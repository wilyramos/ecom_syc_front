"use client";

import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import { useState, useActionState, useEffect, startTransition } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { ProductLine, LineFormValues, initialState } from "@/src/schemas/line.schema";
import { createLineAction, deleteLineAction } from "@/actions/line/lines.actions";
import { makeLineImportSchema } from "./line-import";
import type { ImportConfig, ImportResult } from "@/components/data-table";
import type { Brand } from "@/src/services/brands";

import { Button } from "@/components/ui/button";
import { LineModal } from "./line-modal";
import { ConfirmModal } from "@/components/ui/modals/confirm-modal";
import { DataTable } from "@/components/data-table";
import { getColumns, lineExportColumns } from "./line-columns";

interface LinesClientProps {
    initialData: ProductLine[];
    brands: Brand[];
    categories: { _id: string; nombre: string }[];
}

export function LinesClient({ initialData, brands, categories }: LinesClientProps) {
    const router = useRouter();

    // --- IMPORTACIÓN MASIVA (fila a fila con la misma acción de creación) ---
    const importConfig: ImportConfig<LineFormValues> = {
        templateName: "lineas-de-producto",
        columns: [
            { key: "nombre", label: "Nombre", example: "iPhone 16" },
            { key: "marca", label: "Marca", example: "Apple" },
            { key: "categoria", label: "Categoría", example: "Smartphones" },
            { key: "activo", label: "Activo", example: "Sí" },
        ],
        schema: makeLineImportSchema(brands, categories),
        onImport: async (rows): Promise<ImportResult> => {
            let created = 0;
            const failed: string[] = [];
            for (const row of rows) {
                const res = await createLineAction(initialState, row);
                if (res.success) created++;
                else failed.push(`${row.nombre}: ${res.message || "error"}`);
            }
            router.refresh();
            if (failed.length > 0) {
                throw new Error(`Se crearon ${created} líneas. Fallaron: ${failed.slice(0, 3).join(" · ")}`);
            }
            return { created, message: `${created} líneas creadas.` };
        },
    };

    // --- DELETE SERVER ACTION SETUP ---
    const [deleteState, deleteAction, isDeleting] = useActionState(deleteLineAction, initialState);

    // Estados UI
    const [isOpenForm, setIsOpenForm] = useState(false);
    const [isOpenDelete, setIsOpenDelete] = useState(false);
    const [editingLine, setEditingLine] = useState<ProductLine | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [bulkIds, setBulkIds] = useState<string[]>([]);
    const [isBulkDeleting, setIsBulkDeleting] = useState(false);

    // Escuchar resultado del Delete Action
    useEffect(() => {
        if (deleteState.timestamp) {
            if (deleteState.success) {
                toast.success(deleteState.message);
                setIsOpenDelete(false);
                setDeleteId(null);
            } else {
                toast.error(deleteState.message);
            }
        }
    }, [deleteState]);

    // Handlers
    const handleCreate = () => {
        setEditingLine(null);
        setIsOpenForm(true);
    };

    const handleEdit = (line: ProductLine) => {
        setEditingLine(line);
        setIsOpenForm(true);
    };

    const handleDeleteClick = (id: string) => {
        setDeleteId(id);
        setIsOpenDelete(true);
    };

    // Ejecutar Server Action de borrado
    const onConfirmDelete = () => {
        // Borrado masivo: una acción por línea, reportando cuántas fallaron
        if (bulkIds.length > 0) {
            setIsBulkDeleting(true);
            (async () => {
                let failed = 0;
                for (const id of bulkIds) {
                    const res = await deleteLineAction(initialState, id);
                    if (!res.success) failed++;
                }
                setIsBulkDeleting(false);
                setBulkIds([]);
                setIsOpenDelete(false);
                if (failed > 0) toast.error(`${failed} de ${bulkIds.length} líneas no se pudieron eliminar`);
                else toast.success(`${bulkIds.length} líneas eliminadas`);
                router.refresh();
            })();
            return;
        }
        if (deleteId) {
            startTransition(() => {
                deleteAction(deleteId);
            });
        }
    };

    const columns = getColumns({ onEdit: handleEdit, onDelete: handleDeleteClick });

    return (
        <AdminPageWrapper
            title="Líneas de producto"
            description="Gestiona las líneas o familias de productos."
            showBackButton={false}
            actions={
                <Button onClick={handleCreate}>
                    <Plus /> Nueva línea
                </Button>
            }
        >
            <DataTable
                columns={columns}
                data={initialData}
                searchKey="nombre"
                searchPlaceholder="Buscar línea por nombre…"
                filters={[
                    {
                        columnId: "estado",
                        title: "Estado",
                        options: [
                            { label: "Activas", value: "activo" },
                            { label: "Inactivas", value: "inactivo" },
                        ],
                    },
                ]}
                exportConfig={{ fileName: "lineas-de-producto", columns: lineExportColumns }}
                enableRowSelection
                getRowId={(line) => line._id}
                bulkActions={(rows) => (
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                            setBulkIds(rows.map((r) => r._id));
                            setIsOpenDelete(true);
                        }}
                    >
                        <Trash2 />
                        Eliminar {rows.length}
                    </Button>
                )}
                importConfig={importConfig}
                emptyTitle="No hay líneas"
                emptyDescription="Crea la primera línea de producto para organizar tu catálogo."
            />

            <LineModal
                isOpen={isOpenForm}
                onClose={() => setIsOpenForm(false)}
                initialData={editingLine}
                brands={brands}
                categories={categories}
            />

            <ConfirmModal
                isOpen={isOpenDelete}
                onClose={() => {
                    setIsOpenDelete(false);
                    setBulkIds([]);
                }}
                onConfirm={onConfirmDelete}
                loading={isDeleting || isBulkDeleting}
                title={bulkIds.length > 0 ? `¿Eliminar ${bulkIds.length} líneas?` : "¿Eliminar línea?"}
                description={bulkIds.length > 0 ? "Se borrarán permanentemente las líneas seleccionadas. Esta acción no se puede deshacer." : "Esta acción borrará la línea permanentemente."}
                confirmText="Sí, eliminar"
                variant="destructive"
            />
        </AdminPageWrapper>
    );
}
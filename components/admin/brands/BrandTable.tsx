"use client";

import Image from "next/image";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brand } from "@/src/services/brands";
import BrandDialog from "./BrandDialog";
import { DataTable, type ExportColumn } from "@/components/data-table";

const brandExportColumns: ExportColumn<Brand>[] = [
    { header: "Nombre", accessor: (b) => b.nombre },
    { header: "Slug", accessor: (b) => b.slug },
    { header: "Descripción", accessor: (b) => b.descripcion ?? "" },
    { header: "Activa", accessor: (b) => (b.isActive ? "Sí" : "No") },
    { header: "Creada", accessor: (b) => (b.createdAt ? new Date(b.createdAt) : "") },
];

const columns: ColumnDef<Brand>[] = [
    {
        id: "logo",
        header: "Logo",
        meta: { label: "Logo" },
        enableSorting: false,
        cell: ({ row }) =>
            row.original.logo ? (
                <Image src={row.original.logo} alt={row.original.nombre} width={36} height={36} className="size-9 rounded-md border bg-muted object-contain" />
            ) : (
                <span className="text-muted-foreground">—</span>
            ),
    },
    {
        accessorKey: "nombre",
        header: "Nombre",
        meta: { label: "Nombre" },
        cell: ({ row }) => <span className="font-medium">{row.original.nombre}</span>,
    },
    {
        accessorKey: "slug",
        header: "Slug",
        meta: { label: "Slug" },
        enableSorting: false,
        cell: ({ row }) => <span className="text-muted-foreground">{row.original.slug}</span>,
    },
    {
        id: "estado",
        accessorFn: (b) => (b.isActive ? "activo" : "inactivo"),
        header: "Estado",
        meta: { label: "Estado" },
        cell: ({ row }) => <Badge variant={row.original.isActive ? "default" : "destructive"}>{row.original.isActive ? "Activa" : "Inactiva"}</Badge>,
    },
    {
        id: "actions",
        enableHiding: false,
        enableSorting: false,
        meta: { label: "Acciones", align: "right" },
        header: () => <span className="sr-only">Acciones</span>,
        cell: ({ row }) => (
            <BrandDialog
                brand={row.original}
                trigger={
                    <Button variant="outline" size="sm">
                        Editar
                    </Button>
                }
            />
        ),
    },
];

export default function BrandTable({ brands }: { brands: Brand[] }) {
    return (
        <DataTable
            columns={columns}
            data={brands}
            getRowId={(b) => b._id}
            searchKey="nombre"
            searchPlaceholder="Buscar marca por nombre…"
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
            exportConfig={{ fileName: "marcas", columns: brandExportColumns }}
            emptyTitle="No hay marcas"
            emptyDescription="Crea tu primera marca para asociarla a productos y líneas."
        />
    );
}

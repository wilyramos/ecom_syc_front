"use client";

import * as React from "react";
import {
    type ColumnDef,
    type ColumnFiltersState,
    type OnChangeFn,
    type PaginationState,
    type Row,
    type RowSelectionState,
    type SortingState,
    type VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useDebouncedCallback } from "use-debounce";
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Columns3,
    Download,
    FileSpreadsheet,
    FileText,
    Search,
    Upload,
    X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTableColumnHeader } from "./column-header";
import { ImportDialog } from "./import-dialog";
import { exportRows } from "./export";
import type { ExportConfig, ExportFormat, FacetFilterConfig, ImportConfig, ReactSlot } from "./types";

const ALL = "__all__";
const SELECT_COLUMN_ID = "__select__";

export type DataTableProps<TData, TValue = unknown> = {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];

    /** client: todo en memoria. server: paginación, orden y filtros los resuelve la API. */
    mode?: "client" | "server";
    loading?: boolean;
    getRowId?: (row: TData) => string;

    // Modo servidor
    rowCount?: number;
    pageCount?: number;
    pagination?: PaginationState;
    onPaginationChange?: OnChangeFn<PaginationState>;
    sorting?: SortingState;
    onSortingChange?: OnChangeFn<SortingState>;
    columnFilters?: ColumnFiltersState;
    onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;

    // Búsqueda y filtros
    /** Columna sobre la que busca el campo de texto */
    searchKey?: string;
    searchPlaceholder?: string;
    filters?: FacetFilterConfig[];

    // Selección y acciones masivas
    enableRowSelection?: boolean;
    bulkActions?: (rows: TData[]) => ReactSlot;

    // Herramientas
    exportConfig?: ExportConfig<TData>;
    importConfig?: ImportConfig;
    toolbarActions?: ReactSlot;
    enableColumnVisibility?: boolean;

    // Paginación y textos
    pageSizeOptions?: number[];
    emptyTitle?: string;
    emptyDescription?: string;
    className?: string;
};

/**
 * DataTable: tabla de administración completa sobre shadcn/ui y TanStack Table.
 * Incluye búsqueda, filtros por faceta, orden, selección con acciones masivas,
 * visibilidad de columnas, exportación (CSV/Excel), importación (CSV/Excel con validación),
 * paginación cliente o servidor, y estados de carga y vacío.
 */
export function DataTable<TData, TValue = unknown>({
    columns,
    data,
    mode = "client",
    loading = false,
    getRowId,
    rowCount,
    pageCount,
    pagination: controlledPagination,
    onPaginationChange: controlledOnPaginationChange,
    sorting: controlledSorting,
    onSortingChange: controlledOnSortingChange,
    columnFilters: controlledColumnFilters,
    onColumnFiltersChange: controlledOnColumnFiltersChange,
    searchKey,
    searchPlaceholder = "Buscar…",
    filters = [],
    enableRowSelection = false,
    bulkActions,
    exportConfig,
    importConfig,
    toolbarActions,
    enableColumnVisibility = true,
    pageSizeOptions = [10, 25, 50, 100],
    emptyTitle = "Sin resultados",
    emptyDescription = "No hay registros que coincidan con los filtros.",
    className,
}: DataTableProps<TData, TValue>) {
    const isServer = mode === "server";

    // Estado interno (modo cliente o cuando el padre no controla el estado)
    const [internalSorting, setInternalSorting] = React.useState<SortingState>([]);
    const [internalFilters, setInternalFilters] = React.useState<ColumnFiltersState>([]);
    const [internalPagination, setInternalPagination] = React.useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
    const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
    const [visibility, setVisibility] = React.useState<VisibilityState>({});
    const [importOpen, setImportOpen] = React.useState(false);

    const sorting = controlledSorting ?? internalSorting;
    const onSortingChange = controlledOnSortingChange ?? setInternalSorting;
    const columnFilters = controlledColumnFilters ?? internalFilters;
    const onColumnFiltersChange = controlledOnColumnFiltersChange ?? setInternalFilters;
    const pagination = controlledPagination ?? internalPagination;
    const onPaginationChange = controlledOnPaginationChange ?? setInternalPagination;

    // Columna de selección opcional
    const allColumns = React.useMemo<ColumnDef<TData, TValue>[]>(() => {
        if (!enableRowSelection) return columns;
        const selectCol: ColumnDef<TData, TValue> = {
            id: SELECT_COLUMN_ID,
            enableSorting: false,
            enableHiding: false,
            header: ({ table }) => (
                <Checkbox
                    checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                    onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
                    aria-label="Seleccionar todas las filas de la página"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(v) => row.toggleSelected(!!v)}
                    aria-label="Seleccionar fila"
                />
            ),
            size: 40,
        };
        return [selectCol, ...columns];
    }, [columns, enableRowSelection]);

    const table = useReactTable({
        data,
        columns: allColumns,
        getRowId,
        state: { sorting, columnFilters, pagination, rowSelection, columnVisibility: visibility },
        onSortingChange,
        onColumnFiltersChange,
        onPaginationChange,
        onRowSelectionChange: setRowSelection,
        onColumnVisibilityChange: setVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: isServer ? undefined : getFilteredRowModel(),
        getSortedRowModel: isServer ? undefined : getSortedRowModel(),
        getPaginationRowModel: isServer ? undefined : getPaginationRowModel(),
        manualPagination: isServer,
        manualSorting: isServer,
        manualFiltering: isServer,
        pageCount: isServer ? pageCount ?? -1 : undefined,
        enableRowSelection,
    });

    const totalRows = isServer ? rowCount ?? data.length : table.getPrePaginationRowModel().rows.length;
    const currentPageCount = table.getPageCount();
    const selectedRows = table.getSelectedRowModel().rows;
    const selectedCount = selectedRows.length;
    const activeFilterCount = columnFilters.length;

    // Búsqueda con debounce para no disparar una petición por tecla
    const searchValue = (searchKey && (columnFilters.find((f) => f.id === searchKey)?.value as string)) || "";
    const [searchDraft, setSearchDraft] = React.useState(searchValue);
    React.useEffect(() => setSearchDraft(searchValue), [searchValue]);
    const applySearch = useDebouncedCallback((value: string) => {
        if (!searchKey) return;
        const rest = columnFilters.filter((f) => f.id !== searchKey);
        onColumnFiltersChange(value.trim() ? [...rest, { id: searchKey, value: value.trim() }] : rest);
    }, 350);

    const setFacet = (columnId: string, value: string) => {
        const rest = columnFilters.filter((f) => f.id !== columnId);
        onColumnFiltersChange(value === ALL ? rest : [...rest, { id: columnId, value }]);
    };

    const resetFilters = () => {
        setSearchDraft("");
        onColumnFiltersChange([]);
    };

    const runExport = async (format: ExportFormat) => {
        if (!exportConfig) return;
        const rows = selectedCount > 0
            ? selectedRows.map((r) => r.original)
            : isServer
                ? data
                : table.getPrePaginationRowModel().rows.map((r) => r.original);
        await exportRows(rows, exportConfig.columns, exportConfig.fileName, format);
    };

    const visibleLeafColumns = table.getAllLeafColumns().filter((c) => c.id !== SELECT_COLUMN_ID);
    const colSpan = table.getVisibleLeafColumns().length;

    return (
        <div className={`flex flex-col gap-3 ${className ?? ""}`}>
            {/* Barra de herramientas */}
            <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
                {searchKey && (
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={searchDraft}
                            placeholder={searchPlaceholder}
                            aria-label={searchPlaceholder}
                            className="pl-9 pr-8"
                            onChange={(e) => {
                                setSearchDraft(e.target.value);
                                applySearch(e.target.value);
                            }}
                        />
                        {searchDraft && (
                            <button
                                type="button"
                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                                onClick={() => {
                                    setSearchDraft("");
                                    applySearch("");
                                }}
                                aria-label="Limpiar búsqueda"
                            >
                                <X className="size-3.5" />
                            </button>
                        )}
                    </div>
                )}

                {filters.map((facet) => {
                    const current = (columnFilters.find((f) => f.id === facet.columnId)?.value as string) ?? ALL;
                    return (
                        <Select key={facet.columnId} value={current} onValueChange={(v) => setFacet(facet.columnId, v)}>
                            <SelectTrigger className="w-full md:w-44" aria-label={facet.title}>
                                <SelectValue placeholder={facet.title} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={ALL}>{facet.title}: todos</SelectItem>
                                {facet.options.map((o) => (
                                    <SelectItem key={o.value} value={o.value}>
                                        {o.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    );
                })}

                {(activeFilterCount > 0 || searchDraft) && (
                    <Button variant="ghost" size="sm" onClick={resetFilters}>
                        <X />
                        Limpiar filtros
                        <Badge variant="secondary" className="ml-1">{activeFilterCount}</Badge>
                    </Button>
                )}

                <div className="flex flex-wrap items-center gap-2 md:ml-auto">
                    {toolbarActions}

                    {enableColumnVisibility && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    <Columns3 />
                                    Columnas
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuLabel>Mostrar columnas</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {visibleLeafColumns
                                    .filter((c) => c.getCanHide())
                                    .map((column) => (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(v) => column.toggleVisibility(!!v)}
                                        >
                                            {(column.columnDef.meta as { label?: string } | undefined)?.label ?? column.id}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}

                    {exportConfig && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    <Download />
                                    Exportar
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>
                                    {selectedCount > 0 ? `${selectedCount} seleccionadas` : isServer ? "Página actual" : `${totalRows} filas`}
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onSelect={() => runExport("xlsx")}>
                                    <FileSpreadsheet />
                                    Excel (.xlsx)
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => runExport("csv")}>
                                    <FileText />
                                    CSV (.csv)
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}

                    {importConfig && (
                        <Button variant="outline" size="sm" onClick={() => setImportOpen(true)}>
                            <Upload />
                            Importar
                        </Button>
                    )}
                </div>
            </div>

            {/* Barra de acciones masivas */}
            {enableRowSelection && selectedCount > 0 && (
                <div className="flex flex-wrap items-center gap-3 rounded-md border bg-muted/50 px-4 py-2 text-sm">
                    <span className="font-medium">{selectedCount} seleccionadas</span>
                    <Button variant="ghost" size="sm" onClick={() => table.resetRowSelection()}>
                        Limpiar selección
                    </Button>
                    <div className="ml-auto flex flex-wrap items-center gap-2">
                        {bulkActions?.(selectedRows.map((r: Row<TData>) => r.original))}
                    </div>
                </div>
            )}

            {/* Tabla */}
            <div className="overflow-hidden rounded-md border">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map((group) => (
                                <TableRow key={group.id} className="hover:bg-transparent">
                                    {group.headers.map((header) => {
                                        const meta = header.column.columnDef.meta as { label?: string; align?: "left" | "right" | "center" } | undefined;
                                        const title = meta?.label ?? (typeof header.column.columnDef.header === "string" ? header.column.columnDef.header : header.column.id);
                                        const align = meta?.align === "right" ? "text-right" : meta?.align === "center" ? "text-center" : "";
                                        return (
                                            <TableHead key={header.id} style={{ width: header.getSize() !== 150 ? header.getSize() : undefined }} className={align}>
                                                {header.isPlaceholder
                                                    ? null
                                                    : typeof header.column.columnDef.header === "string"
                                                        ? <DataTableColumnHeader column={header.column} title={title} />
                                                        : flexRender(header.column.columnDef.header, header.getContext())}
                                            </TableHead>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </TableHeader>

                        <TableBody>
                            {loading ? (
                                Array.from({ length: Math.min(pagination.pageSize, 8) }).map((_, i) => (
                                    <TableRow key={`sk-${i}`}>
                                        {table.getVisibleLeafColumns().map((c) => (
                                            <TableCell key={c.id}>
                                                <Skeleton className="h-4 w-full max-w-[160px]" />
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : table.getRowModel().rows.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={colSpan} className="p-0">
                                        <Empty className="border-0">
                                            <EmptyHeader>
                                                <EmptyTitle>{emptyTitle}</EmptyTitle>
                                                <EmptyDescription>{emptyDescription}</EmptyDescription>
                                            </EmptyHeader>
                                        </Empty>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                table.getRowModel().rows.map((row) => (
                                    <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                                        {row.getVisibleCells().map((cell) => {
                                            const meta = cell.column.columnDef.meta as { align?: "left" | "right" | "center" } | undefined;
                                            const align = meta?.align === "right" ? "text-right" : meta?.align === "center" ? "text-center" : "";
                                            return (
                                                <TableCell key={cell.id} className={align}>
                                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                </TableCell>
                                            );
                                        })}
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* Pie: selección, tamaño de página y navegación */}
            <div className="flex flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
                <div className="text-muted-foreground">
                    {enableRowSelection && selectedCount > 0
                        ? `${selectedCount} de ${totalRows} seleccionadas`
                        : `${totalRows} ${totalRows === 1 ? "registro" : "registros"}`}
                </div>

                <div className="flex flex-wrap items-center gap-4 md:gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Filas</span>
                        <Select
                            value={String(pagination.pageSize)}
                            onValueChange={(v) => onPaginationChange({ pageIndex: 0, pageSize: Number(v) })}
                        >
                            <SelectTrigger className="h-8 w-20" aria-label="Filas por página">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {pageSizeOptions.map((size) => (
                                    <SelectItem key={size} value={String(size)}>
                                        {size}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <span className="whitespace-nowrap text-muted-foreground">
                        Página {pagination.pageIndex + 1} de {Math.max(currentPageCount, 1)}
                    </span>

                    <div className="flex items-center gap-1">
                        <Button variant="outline" size="icon-sm" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()} aria-label="Primera página">
                            <ChevronsLeft />
                        </Button>
                        <Button variant="outline" size="icon-sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label="Página anterior">
                            <ChevronLeft />
                        </Button>
                        <Button variant="outline" size="icon-sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Página siguiente">
                            <ChevronRight />
                        </Button>
                        <Button variant="outline" size="icon-sm" onClick={() => table.setPageIndex(Math.max(currentPageCount - 1, 0))} disabled={!table.getCanNextPage()} aria-label="Última página">
                            <ChevronsRight />
                        </Button>
                    </div>
                </div>
            </div>

            {importConfig && (
                <ImportDialog config={importConfig} open={importOpen} onOpenChange={setImportOpen} />
            )}
        </div>
    );
}

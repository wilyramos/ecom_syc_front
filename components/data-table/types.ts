import type { ReactNode } from "react";
import type { ZodTypeAny } from "zod";

/** Valor serializable de una celda de exportación */
export type ExportValue = string | number | boolean | Date | null | undefined;

/** Columna exportable: encabezado visible + función que obtiene el valor de la fila */
export type ExportColumn<TData> = {
    header: string;
    accessor: (row: TData) => ExportValue;
};

export type ExportFormat = "csv" | "xlsx";

/** Columna de importación: clave del objeto validado + etiqueta usada en la plantilla y el archivo */
export type ImportColumn = {
    key: string;
    label: string;
    /** Texto de ejemplo para la plantilla */
    example?: string;
};

export type ImportResult = {
    created?: number;
    message?: string;
};

export type ImportConfig<TImport = Record<string, unknown>> = {
    /** Nombre del archivo de plantilla, sin extensión */
    templateName: string;
    columns: ImportColumn[];
    /** Esquema zod que valida y transforma cada fila */
    schema: ZodTypeAny;
    /** Recibe solo las filas válidas. Debe devolver un resumen o lanzar error. */
    // Sintaxis de método a propósito: permite tipar filas concretas sin problemas de variancia
    onImport(rows: TImport[]): Promise<ImportResult | void>;
};

export type FilterOption = { label: string; value: string };

/** Filtro de faceta (selección única) sobre una columna */
export type FacetFilterConfig = {
    columnId: string;
    title: string;
    options: FilterOption[];
};

export type ExportConfig<TData> = {
    fileName: string;
    columns: ExportColumn<TData>[];
};

export type ReactSlot = ReactNode;

// Metadatos de columna (etiqueta visible, alineación) para la tabla y el menú de columnas
declare module "@tanstack/react-table" {
    // Los genéricos deben llamarse igual que en la declaración original de TanStack.
    // Se referencian en un campo de tipo para que el linter no los marque como no usados.
    interface ColumnMeta<TData extends RowData, TValue> {
        _row?: TData;
        _value?: TValue;
        label?: string;
        align?: "left" | "right" | "center";
    }
}
import type { RowData } from "@tanstack/react-table";

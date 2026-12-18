import type { ExportColumn, ExportFormat, ExportValue } from "./types";

const UTF8_BOM = "\uFEFF";

function formatValue(value: ExportValue): string {
    if (value === null || value === undefined) return "";
    if (value instanceof Date) return Number.isNaN(value.getTime()) ? "" : value.toISOString();
    if (typeof value === "boolean") return value ? "Sí" : "No";
    return String(value);
}

/** Escapa una celda CSV: envuelve en comillas si contiene separador, comillas o saltos de línea. */
function escapeCsv(text: string, separator: string): string {
    const needsQuotes = text.includes(separator) || text.includes('"') || /[\r\n]/.test(text);
    return needsQuotes ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * Genera CSV con BOM UTF-8 y separador `;` (Excel en configuración española lo abre directo).
 */
export function buildCsv<TData>(rows: TData[], columns: ExportColumn<TData>[], separator = ";"): string {
    const header = columns.map((c) => escapeCsv(c.header, separator)).join(separator);
    const body = rows.map((row) =>
        columns.map((c) => escapeCsv(formatValue(c.accessor(row)), separator)).join(separator)
    );
    return UTF8_BOM + [header, ...body].join("\r\n");
}

/** Genera un .xlsx en memoria. Carga SheetJS bajo demanda para no inflar el bundle inicial. */
export async function buildXlsx<TData>(rows: TData[], columns: ExportColumn<TData>[], sheetName = "Datos"): Promise<ArrayBuffer> {
    const XLSX = await import("xlsx");
    const aoa: (string | number | boolean | Date | null)[][] = [
        columns.map((c) => c.header),
        ...rows.map((row) =>
            columns.map((c) => {
                const v = c.accessor(row);
                if (v === undefined) return "";
                if (v instanceof Date) return Number.isNaN(v.getTime()) ? "" : v;
                return v as string | number | boolean | null;
            })
        ),
    ];
    const sheet = XLSX.utils.aoa_to_sheet(aoa);
    // Ancho automático por columna (máx. 40 caracteres)
    sheet["!cols"] = columns.map((c) => {
        const longest = Math.max(c.header.length, ...rows.map((r) => formatValue(c.accessor(r)).length));
        return { wch: Math.min(Math.max(longest + 2, 10), 40) };
    });
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, sheetName.slice(0, 31));
    return XLSX.write(book, { bookType: "xlsx", type: "array" }) as ArrayBuffer;
}

/** Descarga un Blob en el navegador. */
export function downloadBlob(blob: Blob, fileName: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** Exporta filas en el formato indicado y dispara la descarga. */
export async function exportRows<TData>(
    rows: TData[],
    columns: ExportColumn<TData>[],
    fileName: string,
    format: ExportFormat
) {
    const stamp = new Date().toISOString().slice(0, 10);
    const base = `${fileName}-${stamp}`;

    if (format === "csv") {
        const csv = buildCsv(rows, columns);
        downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), `${base}.csv`);
        return;
    }

    const buffer = await buildXlsx(rows, columns, fileName);
    downloadBlob(
        new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }),
        `${base}.xlsx`
    );
}

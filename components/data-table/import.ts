import type { ImportColumn } from "./types";

export type RawRow = Record<string, string>;

export type ParsedFile = {
    headers: string[];
    rows: RawRow[];
};

/** Normaliza un encabezado: minúsculas, sin tildes ni espacios sobrantes. */
export function normalizeHeader(text: string): string {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

/** Detecta el separador (`;` o `,`) mirando la primera línea. */
function detectSeparator(firstLine: string): string {
    const semicolons = (firstLine.match(/;/g) ?? []).length;
    const commas = (firstLine.match(/,/g) ?? []).length;
    return semicolons > commas ? ";" : ",";
}

/** Parser CSV con soporte de comillas, comillas escapadas y saltos de línea dentro de celdas. */
export function parseCsv(text: string): ParsedFile {
    const clean = text.replace(/^\uFEFF/, "");
    const firstLine = clean.split(/\r?\n/, 1)[0] ?? "";
    const sep = detectSeparator(firstLine);

    const records: string[][] = [];
    let field = "";
    let record: string[] = [];
    let inQuotes = false;

    for (let i = 0; i < clean.length; i++) {
        const ch = clean[i];
        if (inQuotes) {
            if (ch === '"') {
                if (clean[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    inQuotes = false;
                }
            } else {
                field += ch;
            }
        } else if (ch === '"') {
            inQuotes = true;
        } else if (ch === sep) {
            record.push(field);
            field = "";
        } else if (ch === "\n" || ch === "\r") {
            if (ch === "\r" && clean[i + 1] === "\n") i++;
            record.push(field);
            records.push(record);
            record = [];
            field = "";
        } else {
            field += ch;
        }
    }
    if (field.length > 0 || record.length > 0) {
        record.push(field);
        records.push(record);
    }

    const nonEmpty = records.filter((r) => r.some((c) => c.trim() !== ""));
    if (nonEmpty.length === 0) return { headers: [], rows: [] };

    const headers = nonEmpty[0].map((h) => h.trim());
    const rows = nonEmpty.slice(1).map((cells) => {
        const row: RawRow = {};
        headers.forEach((h, idx) => {
            row[h] = (cells[idx] ?? "").trim();
        });
        return row;
    });
    return { headers, rows };
}

/** Lee un .xlsx (primera hoja). SheetJS se carga bajo demanda. */
export async function parseXlsx(buffer: ArrayBuffer): Promise<ParsedFile> {
    const XLSX = await import("xlsx");
    const book = XLSX.read(buffer, { type: "array", cellDates: true });
    const sheet = book.Sheets[book.SheetNames[0]];
    if (!sheet) return { headers: [], rows: [] };

    const matrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: "", blankrows: false });
    if (matrix.length === 0) return { headers: [], rows: [] };

    const headers = (matrix[0] as unknown[]).map((h) => String(h ?? "").trim());
    const rows = matrix.slice(1).map((cells) => {
        const row: RawRow = {};
        headers.forEach((h, idx) => {
            const v = (cells as unknown[])[idx];
            row[h] = v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "").trim();
        });
        return row;
    });
    return { headers, rows };
}

/** Lee un archivo según su extensión. */
export async function parseFile(file: File): Promise<ParsedFile> {
    const name = file.name.toLowerCase();
    if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
        return parseXlsx(await file.arrayBuffer());
    }
    if (name.endsWith(".csv") || file.type === "text/csv") {
        return parseCsv(await file.text());
    }
    throw new Error("Formato no soportado. Usa un archivo .csv o .xlsx");
}

/**
 * Asocia las columnas del archivo con las columnas de importación.
 * Acepta la etiqueta o la clave, sin importar mayúsculas, tildes ni espacios.
 */
export function mapRows(parsed: ParsedFile, columns: ImportColumn[]): { mapped: Record<string, string>[]; missing: string[] } {
    const index = new Map<string, string>();
    parsed.headers.forEach((h) => index.set(normalizeHeader(h), h));

    const sourceFor = (col: ImportColumn) => index.get(normalizeHeader(col.label)) ?? index.get(normalizeHeader(col.key));
    const missing = columns.filter((c) => !sourceFor(c)).map((c) => c.label);

    const mapped = parsed.rows.map((row) => {
        const out: Record<string, string> = {};
        for (const col of columns) {
            const source = sourceFor(col);
            out[col.key] = source ? row[source] ?? "" : "";
        }
        return out;
    });
    return { mapped, missing };
}

/** Genera el contenido de la plantilla CSV con las columnas y un ejemplo. */
export function buildTemplateCsv(columns: ImportColumn[]): string {
    const header = columns.map((c) => c.label).join(";");
    const example = columns.map((c) => c.example ?? "").join(";");
    return "\uFEFF" + `${header}\r\n${example}\r\n`;
}

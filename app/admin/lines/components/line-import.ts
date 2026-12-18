import { z } from "zod";
import type { LineFormValues } from "@/src/schemas/line.schema";

type NamedEntity = { _id: string; nombre: string };

const normalize = (text: string) =>
    text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

const TRUE_VALUES = ["si", "sí", "yes", "true", "1", "activo", "activa"];
const FALSE_VALUES = ["no", "false", "0", "inactivo", "inactiva"];

/**
 * Esquema de importación de líneas. Recibe los nombres tal como aparecen en el archivo
 * (marca y categoría por nombre) y los convierte en ids válidos para la API.
 */
export function makeLineImportSchema(brands: NamedEntity[], categories: NamedEntity[]) {
    const brandIds = new Map(brands.map((b) => [normalize(b.nombre), b._id]));
    const categoryIds = new Map(categories.map((c) => [normalize(c.nombre), c._id]));

    return z
        .object({
            nombre: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres"),
            marca: z.string().trim().min(1, "La marca es obligatoria"),
            categoria: z.string().trim().optional().default(""),
            activo: z.string().trim().optional().default("Sí"),
        })
        .transform((row, ctx): LineFormValues => {
            const brand = brandIds.get(normalize(row.marca));
            if (!brand) {
                ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["marca"], message: `Marca no encontrada: "${row.marca}"` });
            }

            let category: string | undefined;
            if (row.categoria) {
                category = categoryIds.get(normalize(row.categoria));
                if (!category) {
                    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["categoria"], message: `Categoría no encontrada: "${row.categoria}"` });
                }
            }

            const status = normalize(row.activo);
            const isActive = TRUE_VALUES.includes(status) ? true : FALSE_VALUES.includes(status) ? false : null;
            if (isActive === null) {
                ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["activo"], message: "Usa Sí o No en la columna Activo" });
            }

            if (!brand || isActive === null) return z.NEVER;
            return { nombre: row.nombre, brand, category, isActive };
        });
}

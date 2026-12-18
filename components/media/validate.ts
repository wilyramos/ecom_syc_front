// File: frontend/components/media/validate.ts

import type { MediaConstraints } from "./types";

export const DEFAULT_CONSTRAINTS: Required<MediaConstraints> = {
    accept: ["image/jpeg", "image/png", "image/webp", "image/gif"],
    maxFiles: 15,
    maxSizeMB: 5,
};

export interface ValidationResult {
    valid: File[];
    errors: string[];
}

/** Valida tipo, tamaño y cupo antes de subir. Devuelve los válidos y los mensajes de error. */
export function validateFiles(
    files: File[],
    constraints: Required<MediaConstraints>,
    currentCount: number
): ValidationResult {
    const valid: File[] = [];
    const errors: string[] = [];
    let total = currentCount;

    for (const file of files) {
        if (!constraints.accept.includes(file.type)) {
            errors.push(`"${file.name}" no es un formato permitido.`);
            continue;
        }
        if (file.size > constraints.maxSizeMB * 1024 * 1024) {
            errors.push(`"${file.name}" supera ${constraints.maxSizeMB} MB.`);
            continue;
        }
        if (total >= constraints.maxFiles) {
            errors.push(`Solo se permiten ${constraints.maxFiles} archivos.`);
            break;
        }
        valid.push(file);
        total += 1;
    }

    return { valid, errors };
}

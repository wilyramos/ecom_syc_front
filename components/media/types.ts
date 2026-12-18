// File: frontend/components/media/types.ts
// Tipos del módulo de medios. Son independientes de cualquier dominio (producto, marca, banner...).

export type MediaStatus = "uploading" | "ready" | "error";

export interface MediaItem {
    /** Identificador estable en el cliente (temporal mientras sube, luego el que devuelva el uploader) */
    id: string;
    /** URL definitiva. Vacía mientras el archivo sube. */
    url: string;
    status: MediaStatus;
    /** Vista previa local (blob) mientras sube */
    previewUrl?: string;
    name?: string;
    error?: string;
}

/** Resultado de subir un archivo */
export interface MediaUploadResult {
    url: string;
    id?: string;
}

/**
 * Adaptador de subida: el módulo no sabe nada del backend.
 * Recibe los archivos y devuelve una URL por archivo, en el mismo orden.
 */
export type MediaUploader = (files: File[]) => Promise<MediaUploadResult[]>;

/** Elemento de la biblioteca existente (para elegir sin volver a subir) */
export interface MediaLibraryItem {
    url: string;
    id?: string;
    name?: string;
}

export interface MediaConstraints {
    /** Tipos MIME aceptados */
    accept?: string[];
    /** Máximo de elementos totales en el módulo */
    maxFiles?: number;
    /** Tamaño máximo por archivo en MB */
    maxSizeMB?: number;
}

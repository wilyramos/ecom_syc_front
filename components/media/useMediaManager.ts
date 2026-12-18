"use client";

// File: frontend/components/media/useMediaManager.ts
// Lógica del módulo: agregar (con validación y placeholders), reintentar, quitar y reordenar.
// Es un hook controlado: el estado vive en el componente que lo usa (value/onChange).

import { useCallback, useRef } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type { MediaConstraints, MediaItem, MediaUploader } from "./types";
import { DEFAULT_CONSTRAINTS, validateFiles } from "./validate";

interface UseMediaManagerOptions {
    value: MediaItem[];
    onChange: (items: MediaItem[]) => void;
    uploader: MediaUploader;
    constraints?: MediaConstraints;
    onError?: (message: string) => void;
}

export function useMediaManager({ value, onChange, uploader, constraints, onError }: UseMediaManagerOptions) {
    const resolved: Required<MediaConstraints> = { ...DEFAULT_CONSTRAINTS, ...constraints };

    // Siempre el valor más reciente (las subidas terminan después de renderizar)
    const valueRef = useRef(value);
    valueRef.current = value;

    // Archivos pendientes o fallidos, para poder reintentar
    const filesRef = useRef(new Map<string, File>());

    const commit = useCallback(
        (next: MediaItem[]) => {
            valueRef.current = next;
            onChange(next);
        },
        [onChange]
    );

    const reportError = useCallback(
        (message: string) => {
            if (onError) onError(message);
        },
        [onError]
    );

    /** Sube los archivos de los placeholders indicados y reemplaza cada uno por su resultado. */
    const runUpload = useCallback(
        async (pending: { id: string; file: File }[]) => {
            try {
                const results = await uploader(pending.map((p) => p.file));

                const next = valueRef.current.map((item) => {
                    const index = pending.findIndex((p) => p.id === item.id);
                    if (index === -1) return item;

                    const result = results[index];
                    if (!result) {
                        return { ...item, status: "error" as const, error: "No se recibió respuesta del servidor." };
                    }

                    if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
                    filesRef.current.delete(item.id);

                    return {
                        id: result.id ?? item.id,
                        url: result.url,
                        name: item.name,
                        status: "ready" as const,
                    };
                });

                commit(next);
            } catch (error) {
                const message = error instanceof Error ? error.message : "Error al subir los archivos.";
                commit(
                    valueRef.current.map((item) =>
                        pending.some((p) => p.id === item.id) ? { ...item, status: "error", error: message } : item
                    )
                );
                reportError(message);
            }
        },
        [uploader, commit, reportError]
    );

    /** Agrega archivos: valida, crea placeholders con vista previa y sube en segundo plano. */
    const addFiles = useCallback(
        (files: File[]) => {
            const { valid, errors } = validateFiles(files, resolved, valueRef.current.length);
            errors.forEach(reportError);
            if (valid.length === 0) return;

            const placeholders: MediaItem[] = valid.map((file) => {
                const id = `tmp-${crypto.randomUUID()}`;
                filesRef.current.set(id, file);
                return {
                    id,
                    url: "",
                    previewUrl: URL.createObjectURL(file),
                    name: file.name,
                    status: "uploading",
                };
            });

            commit([...valueRef.current, ...placeholders]);
            void runUpload(placeholders.map((p) => ({ id: p.id, file: filesRef.current.get(p.id)! })));
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [commit, runUpload, reportError, resolved.accept.join("|"), resolved.maxFiles, resolved.maxSizeMB]
    );

    /** Reintenta un elemento que falló. */
    const retry = useCallback(
        (id: string) => {
            const file = filesRef.current.get(id);
            if (!file) {
                reportError("El archivo ya no está disponible. Vuelve a seleccionarlo.");
                return;
            }
            commit(valueRef.current.map((item) => (item.id === id ? { ...item, status: "uploading", error: undefined } : item)));
            void runUpload([{ id, file }]);
        },
        [commit, runUpload, reportError]
    );

    /** Quita un elemento del módulo (no lo borra del servidor). */
    const remove = useCallback(
        (id: string) => {
            const item = valueRef.current.find((i) => i.id === id);
            if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl);
            filesRef.current.delete(id);
            commit(valueRef.current.filter((i) => i.id !== id));
        },
        [commit]
    );

    /** Mueve un elemento de una posición a otra (reordenado). */
    const move = useCallback(
        (from: number, to: number) => {
            if (from === to) return;
            commit(arrayMove(valueRef.current, from, to));
        },
        [commit]
    );

    /** Hace principal un elemento (lo pasa a la primera posición). */
    const makePrimary = useCallback(
        (id: string) => {
            const index = valueRef.current.findIndex((i) => i.id === id);
            if (index > 0) move(index, 0);
        },
        [move]
    );

    return { addFiles, retry, remove, move, makePrimary, constraints: resolved };
}

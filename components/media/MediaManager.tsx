"use client";

// File: frontend/components/media/MediaManager.tsx
// Módulo de medios completo, reutilizable en cualquier formulario:
// zona de subida + grilla ordenable + biblioteca de imágenes existentes.
//
// Uso:
//   <MediaManager value={items} onChange={setItems} uploader={miSubida} name="imagenes" library={pool} />
//
// - `uploader` es el único punto que conoce el backend (ver README.md).
// - `name` genera inputs ocultos con las URLs listas, para formularios nativos.

import { useState } from "react";
import { toast } from "sonner";
import { ImageIcon, Library } from "lucide-react";
import { Button } from "@/components/ui/button";
import MediaDropzone from "./MediaDropzone";
import MediaGrid from "./MediaGrid";
import MediaLibrary from "./MediaLibrary";
import { useMediaManager } from "./useMediaManager";
import type { MediaConstraints, MediaItem, MediaLibraryItem, MediaUploader } from "./types";

export interface MediaManagerProps {
    value: MediaItem[];
    onChange: (items: MediaItem[]) => void;
    uploader: MediaUploader;
    constraints?: MediaConstraints;
    /** Imágenes existentes para elegir. Si no se pasa, no se muestra el botón de biblioteca. */
    library?: MediaLibraryItem[];
    /** Nombre para inputs ocultos (name[]) con las URLs listas */
    name?: string;
    label?: string;
    hint?: string;
    disabled?: boolean;
    onError?: (message: string) => void;
}

export default function MediaManager({
    value,
    onChange,
    uploader,
    constraints,
    library,
    name,
    label = "Multimedia",
    hint,
    disabled,
    onError,
}: MediaManagerProps) {
    const [libraryOpen, setLibraryOpen] = useState(false);

    const { addFiles, retry, remove, move, makePrimary, constraints: resolved } = useMediaManager({
        value,
        onChange,
        uploader,
        constraints,
        onError: onError ?? ((message) => toast.error(message)),
    });

    const readyUrls = value.filter((i) => i.status === "ready").map((i) => i.url);
    const readyItems = value.filter((i) => i.status === "ready");

    const handleLibraryConfirm = (urls: string[]) => {
        // Añade solo las que aún no están en el módulo, manteniendo el orden elegido
        const existing = new Set(readyUrls);
        const additions: MediaItem[] = urls
            .filter((url) => !existing.has(url))
            .map((url) => ({ id: url, url, status: "ready" as const }));
        if (additions.length === 0) return;

        const room = resolved.maxFiles - value.length;
        if (room <= 0) {
            (onError ?? ((m: string) => toast.error(m)))(`Solo se permiten ${resolved.maxFiles} archivos.`);
            return;
        }
        onChange([...value, ...additions.slice(0, room)]);
    };

    const canAdd = !disabled && value.length < resolved.maxFiles;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-[var(--color-text-secondary)]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{label}</h3>
                    <span className="text-xs text-[var(--color-text-tertiary)]">
                        {value.length}/{resolved.maxFiles}
                    </span>
                </div>
                {library && library.length > 0 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => setLibraryOpen(true)} disabled={!canAdd}>
                        <Library className="h-3.5 w-3.5" /> Biblioteca
                    </Button>
                )}
            </div>

            {hint && <p className="text-xs text-[var(--color-text-tertiary)]">{hint}</p>}

            <MediaDropzone
                accept={resolved.accept}
                onFiles={(files) => addFiles(files)}
                onRejected={() => (onError ?? ((m: string) => toast.error(m)))(`Solo se aceptan ${resolved.accept.map((a) => a.replace("image/", "")).join(", ")} (máx. ${resolved.maxSizeMB} MB).`)}
                disabled={!canAdd}
            />

            {value.length > 0 && (
                <MediaGrid
                    items={value}
                    onMove={move}
                    onRemove={remove}
                    onRetry={retry}
                    onMakePrimary={makePrimary}
                    disabled={disabled}
                />
            )}

            {name &&
                readyItems.map((item) => (
                    <input key={item.id} type="hidden" name={`${name}[]`} value={item.url} />
                ))}

            {library && (
                <MediaLibrary
                    open={libraryOpen}
                    onOpenChange={setLibraryOpen}
                    items={library}
                    initialSelection={readyUrls}
                    onConfirm={handleLibraryConfirm}
                />
            )}
        </div>
    );
}


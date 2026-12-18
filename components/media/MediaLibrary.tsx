"use client";

// File: frontend/components/media/MediaLibrary.tsx
// Diálogo para elegir imágenes ya existentes (selección múltiple) sin volver a subirlas.

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import {
    Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { MediaLibraryItem } from "./types";

interface MediaLibraryProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    items: MediaLibraryItem[];
    /** URLs ya seleccionadas al abrir */
    initialSelection?: string[];
    onConfirm: (urls: string[]) => void;
    title?: string;
}

export default function MediaLibrary({
    open,
    onOpenChange,
    items,
    initialSelection = [],
    onConfirm,
    title = "Biblioteca de medios",
}: MediaLibraryProps) {
    const [selected, setSelected] = useState<string[]>(initialSelection);

    useEffect(() => {
        if (open) setSelected(initialSelection);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const toggle = (url: string) =>
        setSelected((prev) => (prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]));

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>Selecciona una o varias imágenes existentes.</DialogDescription>
                </DialogHeader>

                {items.length === 0 ? (
                    <p className="py-10 text-center text-sm text-[var(--color-text-tertiary)]">No hay imágenes disponibles.</p>
                ) : (
                    <ul className="grid max-h-[60vh] grid-cols-3 gap-3 overflow-y-auto p-1 sm:grid-cols-4 md:grid-cols-5">
                        {items.map((item) => {
                            const isSelected = selected.includes(item.url);
                            return (
                                <li key={item.url}>
                                    <button
                                        type="button"
                                        onClick={() => toggle(item.url)}
                                        aria-pressed={isSelected}
                                        className={cn(
                                            "relative aspect-square w-full overflow-hidden rounded-lg border-2 bg-[var(--color-bg-primary)] transition-colors",
                                            isSelected ? "border-[var(--color-text-primary)]" : "border-[var(--color-border-default)] hover:border-[var(--color-border-strong)]"
                                        )}
                                    >
                                        <Image src={item.url} alt={item.name ?? "Imagen"} fill sizes="160px" unoptimized className="object-contain p-2" />
                                        {isSelected && (
                                            <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-text-primary)] text-[var(--color-text-inverse)]">
                                                <Check className="h-3 w-3" />
                                            </span>
                                        )}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}

                <DialogFooter className="gap-2">
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                        Cancelar
                    </Button>
                    <Button type="button" variant="primary" onClick={() => { onConfirm(selected); onOpenChange(false); }}>
                        Usar {selected.length > 0 ? `(${selected.length})` : ""}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

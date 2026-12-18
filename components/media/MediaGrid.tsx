"use client";

// File: frontend/components/media/MediaGrid.tsx
// Grilla ordenable (arrastrar para reordenar). El primer elemento es el principal.

import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { GripVertical, Loader2, RotateCcw, Star, X, AlertCircle } from "lucide-react";
import type { MediaItem } from "./types";
import { cn } from "@/lib/utils";

interface MediaGridProps {
    items: MediaItem[];
    onMove: (from: number, to: number) => void;
    onRemove: (id: string) => void;
    onRetry: (id: string) => void;
    onMakePrimary: (id: string) => void;
    disabled?: boolean;
}

export default function MediaGrid({ items, onMove, onRemove, onRetry, onMakePrimary, disabled }: MediaGridProps) {
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;
        const from = items.findIndex((i) => i.id === active.id);
        const to = items.findIndex((i) => i.id === over.id);
        if (from !== -1 && to !== -1) onMove(from, to);
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {items.map((item, index) => (
                        <MediaTile
                            key={item.id}
                            item={item}
                            isPrimary={index === 0}
                            disabled={disabled}
                            onRemove={onRemove}
                            onRetry={onRetry}
                            onMakePrimary={onMakePrimary}
                        />
                    ))}
                </ul>
            </SortableContext>
        </DndContext>
    );
}

interface MediaTileProps {
    item: MediaItem;
    isPrimary: boolean;
    disabled?: boolean;
    onRemove: (id: string) => void;
    onRetry: (id: string) => void;
    onMakePrimary: (id: string) => void;
}

function MediaTile({ item, isPrimary, disabled, onRemove, onRetry, onMakePrimary }: MediaTileProps) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
    const src = item.status === "uploading" ? item.previewUrl : item.url;

    return (
        <li
            ref={setNodeRef}
            style={{ transform: CSS.Transform.toString(transform), transition }}
            className={cn(
                "group relative aspect-square overflow-hidden rounded-lg border bg-[var(--color-bg-primary)]",
                isPrimary ? "border-[var(--color-text-primary)]" : "border-[var(--color-border-default)]",
                isDragging && "z-10 opacity-80 shadow-lg"
            )}
        >
            {src ? (
                <Image src={src} alt={item.name ?? "Imagen"} fill sizes="200px" unoptimized className="object-contain p-2" />
            ) : null}

            {isPrimary && (
                <span className="absolute left-2 top-2 rounded bg-[var(--color-text-primary)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-text-inverse)]">
                    Principal
                </span>
            )}

            {item.status === "uploading" && (
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-bg-primary)]/70">
                    <Loader2 className="h-6 w-6 animate-spin text-[var(--color-text-secondary)]" aria-label="Subiendo" />
                </div>
            )}

            {item.status === "error" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[var(--color-error-light)]/90 p-2 text-center">
                    <AlertCircle className="h-5 w-5 text-[var(--color-error)]" />
                    <p className="line-clamp-2 text-[11px] text-[var(--color-error)]">{item.error}</p>
                    <button
                        type="button"
                        onClick={() => onRetry(item.id)}
                        disabled={disabled}
                        className="inline-flex items-center gap-1 rounded bg-[var(--color-bg-primary)] px-2 py-1 text-[11px] font-semibold text-[var(--color-text-primary)] border border-[var(--color-border-default)]"
                    >
                        <RotateCcw className="h-3 w-3" /> Reintentar
                    </button>
                </div>
            )}

            {item.status === "ready" && (
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/60 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                    {!isPrimary ? (
                        <button
                            type="button"
                            onClick={() => onMakePrimary(item.id)}
                            disabled={disabled}
                            className="rounded bg-white/90 p-1 text-[var(--color-text-primary)]"
                            aria-label="Hacer principal"
                            title="Hacer principal"
                        >
                            <Star className="h-3.5 w-3.5" />
                        </button>
                    ) : (
                        <span />
                    )}
                    <button
                        type="button"
                        {...attributes}
                        {...listeners}
                        disabled={disabled}
                        className="cursor-grab rounded bg-white/90 p-1 text-[var(--color-text-primary)] active:cursor-grabbing"
                        aria-label="Reordenar"
                        title="Arrastra para reordenar"
                    >
                        <GripVertical className="h-3.5 w-3.5" />
                    </button>
                </div>
            )}

            <button
                type="button"
                onClick={() => onRemove(item.id)}
                disabled={disabled}
                className="absolute right-1.5 top-1.5 rounded-full bg-[var(--color-bg-inverse)]/70 p-1 text-[var(--color-text-inverse)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                aria-label="Quitar"
                title="Quitar"
            >
                <X className="h-3 w-3" />
            </button>
        </li>
    );
}

"use client";

// File: frontend/components/media/MediaDropzone.tsx
// Zona de arrastre y clic para seleccionar archivos. Solo presentación + validación de tipo del navegador.

import { useDropzone, type FileRejection } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

interface MediaDropzoneProps {
    accept: string[];
    onFiles: (files: File[]) => void;
    onRejected?: (rejections: FileRejection[]) => void;
    disabled?: boolean;
    className?: string;
}

export default function MediaDropzone({ accept, onFiles, onRejected, disabled, className }: MediaDropzoneProps) {
    const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
        accept: Object.fromEntries(accept.map((mime) => [mime, []])),
        onDrop: (accepted, rejected) => {
            if (accepted.length) onFiles(accepted);
            if (rejected.length && onRejected) onRejected(rejected);
        },
        disabled,
        multiple: true,
    });

    return (
        <div
            {...getRootProps({
                className: cn(
                    "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors",
                    "border-[var(--color-border-default)] bg-[var(--color-bg-primary)] hover:bg-[var(--color-bg-secondary)]",
                    isDragActive && !isDragReject && "border-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]",
                    isDragReject && "border-[var(--color-error)] bg-[var(--color-error-light)]",
                    disabled && "pointer-events-none opacity-50",
                    className
                ),
            })}
        >
            <input {...getInputProps()} />
            <UploadCloud className="h-6 w-6 text-[var(--color-text-tertiary)]" aria-hidden="true" />
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
                {isDragReject ? "Archivo no válido" : isDragActive ? "Suelta los archivos aquí" : "Arrastra archivos o haz clic para seleccionar"}
            </p>
        </div>
    );
}

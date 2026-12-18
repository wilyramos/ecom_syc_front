"use client";

//File: frontend/components/collections/CollectionHero.tsx

import Image from "next/image";
import Link from "next/link";
import type { CatalogResponse } from "@/src/schemas/catalog";
import StoreContainer from "@/components/store/StoreContainer";
import { cn } from "@/lib/utils";

interface Props {
    context: CatalogResponse["context"];
}

export default function CollectionHero({ context }: Props) {
    const { collectionName, collectionDesc, collectionImage, collectionColor, collectionIcon } = context;
    const hasImage = Boolean(collectionImage);

    // Con imagen el texto va en blanco sobre degradado oscuro; sin imagen, en oscuro sobre el color de la colección
    const titleClass = hasImage ? "text-white" : "text-[var(--color-text-primary)]";
    const subtextClass = hasImage ? "text-white/80" : "text-[var(--color-text-secondary)]";
    const navClass = hasImage ? "text-white/70" : "text-[var(--color-text-tertiary)]";

    return (
        <div className="relative w-full overflow-hidden" style={{ minHeight: "220px" }}>
            {hasImage ? (
                <Image
                    src={collectionImage!}
                    alt={collectionName ?? "Colección"}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
            ) : (
                <div
                    className="absolute inset-0"
                    style={{ backgroundColor: collectionColor || "var(--color-bg-secondary)" }}
                />
            )}

            {hasImage && <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />}

            <StoreContainer
                className="relative z-10 flex flex-col justify-end gap-2 py-10 md:py-14"
                style={{ minHeight: "220px" }}
            >
                <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5 text-xs", navClass)}>
                    <Link href="/" className="transition-colors hover:text-[var(--color-accent)]">Inicio</Link>
                    <span aria-hidden="true">/</span>
                    <Link href="/colecciones" className="transition-colors hover:text-[var(--color-accent)]">Colecciones</Link>
                    <span aria-hidden="true">/</span>
                    <span className={cn("font-medium", titleClass)} aria-current="page">{collectionName}</span>
                </nav>

                <div className="flex items-center gap-3">
                    {collectionIcon && <span className="text-4xl" aria-hidden="true">{collectionIcon}</span>}
                    <h1 className={cn("text-3xl md:text-5xl font-bold tracking-tight leading-tight", titleClass)}>
                        {collectionName}
                    </h1>
                </div>
                {collectionDesc && (
                    <p className={cn("max-w-xl text-sm md:text-base", subtextClass)}>{collectionDesc}</p>
                )}
            </StoreContainer>
        </div>
    );
}

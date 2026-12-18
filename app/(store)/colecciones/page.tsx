import Link from "next/link";
import Image from "next/image";
import { getActiveCollections } from "@/src/services/collection-service";
import type { Metadata } from "next";
import type { Collection } from "@/src/schemas/collection.schema";
import StoreSection from "@/components/store/StoreSection";
import PageHeader from "@/components/store/PageHeader";
import ProductGrid from "@/components/store/ProductGrid";
import EmptyState from "@/components/store/EmptyState";

export const metadata: Metadata = {
    title: "Colecciones | S&C Mobile",
    description: "Explora nuestras colecciones temáticas de productos en S&C Mobile.",
};

function CollectionCard({ col }: { col: Collection }) {
    const heroImage = col.bannerImage || col.image;

    return (
        <Link
            href={`/colecciones/${col.slug}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-[var(--store-border)] transition-shadow duration-300 hover:shadow-lg hover:shadow-black/5 md:aspect-[16/10]"
            style={{ backgroundColor: col.color ?? "var(--color-bg-secondary)" }}
        >
            {heroImage && (
                <Image
                    src={heroImage}
                    alt={col.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
            )}

            {/* Gradiente inferior para legibilidad del texto */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            <div className="absolute inset-0 z-10 flex flex-col justify-end p-3 md:p-4">
                <div className="flex min-w-0 items-center gap-1.5">
                    {col.icon && (
                        <span className="shrink-0 text-sm" aria-hidden="true">
                            {col.icon}
                        </span>
                    )}
                    <p className="truncate text-sm font-bold leading-tight text-white">{col.name}</p>
                </div>
                {col.description && (
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-white/80">{col.description}</p>
                )}
            </div>
        </Link>
    );
}

export default async function CollectionsIndexPage() {
    const collections = await getActiveCollections();

    return (
        <StoreSection className="min-h-[60vh]">
            <PageHeader
                breadcrumbs={[{ label: "Colecciones", href: "/colecciones" }]}
                title="Colecciones"
                description="Explora nuestras selecciones temáticas."
            />

            {collections.length === 0 ? (
                <EmptyState
                    title="Sin colecciones por ahora"
                    description="No hay colecciones disponibles por el momento."
                />
            ) : (
                <ProductGrid>
                    {collections.map((col) => (
                        <CollectionCard key={col._id} col={col} />
                    ))}
                </ProductGrid>
            )}
        </StoreSection>
    );
}

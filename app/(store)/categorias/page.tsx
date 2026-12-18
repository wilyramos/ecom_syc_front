import { Metadata } from "next";
import Link from "next/link";
import { getAllSubcategories } from "@/src/services/categorys";
import CategoryCard from "@/components/category/category-card";
import StoreSection from "@/components/store/StoreSection";
import PageHeader from "@/components/store/PageHeader";
import SectionHeader from "@/components/store/SectionHeader";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
    title: "Categorías | S&C Mobile",
    description:
        "Explora todas nuestras subcategorías y encuentra productos específicos organizados para ti.",
    alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/categorias`,
    },
};

export default async function CategoriesPage() {
    const subcategories = await getAllSubcategories();

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Subcategorías de Productos",
        itemListElement: subcategories.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${process.env.NEXT_PUBLIC_BASE_URL}${routes.catalog({ category: c.slug })}`,
        })),
    };

    const sortedIndex = [...subcategories].sort((a, b) => a.nombre.localeCompare(b.nombre));

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <StoreSection className="min-h-[60vh]">
                <PageHeader
                    breadcrumbs={[{ label: "Categorías", href: "/categorias" }]}
                    title="Categorías"
                    description="Navega por nuestras subcategorías."
                />

                <section aria-labelledby="catalogo-categorias" className="mb-14">
                    <h2 id="catalogo-categorias" className="sr-only">Catálogo</h2>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
                        {subcategories.map((c) => (
                            <CategoryCard key={c._id} category={c} />
                        ))}
                    </div>
                </section>

                {/* Índice alfabético (enlaces de texto) */}
                <section aria-labelledby="indice-categorias" className="border-t border-[var(--color-border-subtle)] pt-10">
                    <SectionHeader title="Índice" />
                    <div className="columns-2 gap-8 md:columns-3 lg:columns-4">
                        {sortedIndex.map((c) => (
                            <Link
                                key={c._id}
                                href={routes.catalog({ category: c.slug })}
                                className="mb-3 block break-inside-avoid text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                            >
                                {c.nombre}
                            </Link>
                        ))}
                    </div>
                </section>
            </StoreSection>
        </>
    );
}

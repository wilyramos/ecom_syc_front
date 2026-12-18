"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import type { CategoryResponse } from "@/src/schemas/category.schema";
import type { Collection } from "@/src/schemas/collection.schema";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { buildCategoryTree } from "@/src/lib/category-tree";

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const itemText =
    "text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]";

export default function ClientCategoriasDesktop({
    categories,
    collections = [],
}: {
    categories: CategoryResponse[];
    collections?: Collection[];
}) {
    const tree = React.useMemo(() => buildCategoryTree(categories), [categories]);

    return (
        <NavigationMenu className="z-50 w-full max-w-none justify-start">
            <NavigationMenuList className="gap-1">
                {/* CATEGORÍAS */}
                {tree.map(({ category, children }) => {
                    const categoryHref = routes.catalog({ category: category.slug });

                    // Sin subcategorías → link directo
                    if (children.length === 0) {
                        return (
                            <NavigationMenuItem key={category._id}>
                                <NavigationMenuLink
                                    asChild
                                    className={cn(navigationMenuTriggerStyle(), itemText)}
                                >
                                    <Link href={categoryHref}>{category.nombre}</Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        );
                    }

                    // Con subcategorías → dropdown
                    const twoColumns = children.length > 5;

                    return (
                        <NavigationMenuItem key={category._id}>
                            <NavigationMenuTrigger className={itemText}>
                                {category.nombre}
                            </NavigationMenuTrigger>

                            <NavigationMenuContent>
                                <div className={cn("p-3", twoColumns ? "w-[460px]" : "w-[260px]")}>
                                    
                                    <div
                                        className="my-2 h-px bg-[var(--color-border-subtle)]"
                                        aria-hidden
                                    />

                                    <ul className={cn("grid gap-1", twoColumns && "grid-cols-2")}>
                                        {children.map((sub) => (
                                            <SubcategoryItem
                                                key={sub._id}
                                                href={routes.catalog({ category: sub.slug })}
                                                title={sub.nombre}
                                                image={sub.image}
                                            />
                                        ))}
                                    </ul>
                                </div>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    );
                })}

                {/* COLECCIONES */}
                {collections.map((col) => {
                    const color = col.color?.trim() ? col.color : undefined;

                    return (
                        <NavigationMenuItem key={col._id}>
                            <NavigationMenuLink asChild>
                                <Link
                                    href={`/colecciones/${col.slug}`}
                                    className="group flex-row items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--color-bg-secondary)]"
                                    style={{ color: color ?? "currentColor" }}
                                >
                                    <span
                                        className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] transition-transform group-hover:scale-105"
                                        style={color ? { borderColor: color } : undefined}
                                    >
                                        {col.image ? (
                                            <Image
                                                src={col.image}
                                                alt={col.name}
                                                width={20}
                                                height={20}
                                                className="h-full w-full object-cover"
                                                unoptimized
                                            />
                                        ) : col.icon ? (
                                            <span className="text-xs leading-none">{col.icon}</span>
                                        ) : (
                                            <span
                                                className="h-1.5 w-1.5 rounded-full"
                                                style={{ backgroundColor: color ?? "var(--muted-foreground)" }}
                                            />
                                        )}
                                    </span>
                                    <span className="whitespace-nowrap">{col.name}</span>
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    );
                })}
            </NavigationMenuList>
        </NavigationMenu>
    );
}

function SubcategoryItem({
    title,
    href,
    image,
}: {
    title: string;
    href: string;
    image?: string | null;
}) {
    return (
        <li>
            <NavigationMenuLink
                asChild
                className="group flex-row items-center justify-start gap-3 rounded-md p-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-accent)] focus:bg-[var(--color-bg-secondary)] focus:text-[var(--color-accent)]"
            >
                <Link href={href}>
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]">
                        {image ? (
                            <Image
                                src={image}
                                alt=""
                                fill
                                sizes="36px"
                                className="object-contain p-1"
                                unoptimized
                            />
                        ) : (
                            <span className="flex h-full w-full items-center justify-center text-[8px] font-bold text-[var(--color-text-tertiary)] opacity-40">
                                GP
                            </span>
                        )}
                    </span>
                    <span className="truncate text-[13px] font-medium">{title}</span>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}
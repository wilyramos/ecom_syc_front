"use client";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { useState } from "react";
import type { CategoryListResponse, CategoryResponse } from "@/src/schemas/category.schema";
import Logo from "../ui/Logo";
import { ChevronRight, Menu } from "lucide-react";

export default function ClientCategorias({ categories }: { categories: CategoryResponse[] }) {
    const [open, setOpen] = useState(false);

    const grouped = categories.reduce((acc, category) => {
        const parentId =
            category.parent && typeof category.parent !== "string"
                ? category.parent._id
                : null;

        const key = parentId ?? "root";
        if (!acc[key]) acc[key] = [];
        acc[key].push(category);
        return acc;
    }, {} as Record<string, CategoryListResponse>);

    const rootCategories = grouped["root"] || [];

    const handleToggle = () => setOpen(!open);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-1 transition px-2 py-1 cursor-pointer font-semibold text-[var(--color-text-primary)]">
                    <Menu size={20} />
                    Categorías
                </Button>
            </SheetTrigger>

            <SheetContent
                side="left"
                className="w-[340px] px-5 py-6 shadow-xl border-r rounded-r-2xl"
            >
                <div className="pb-4 border-b mb-4">
                    <SheetHeader>
                        <SheetTitle className="text-lg font-semibold flex justify-between items-center">
                            <div className="text-center">
                                <Logo />
                            </div>
                            {/* <span className="uppercase font-bold">categorías</span> */}
                        </SheetTitle>
                    </SheetHeader>
                </div>

                <ScrollArea className="h-[calc(100vh-140px)] pr-2">
                    <div className="space-y-4">
                        {rootCategories.map((cat) => {
                            const subcategories = grouped[cat._id] || [];

                            return (
                                <div key={cat._id}>
                                    <details className="group">
                                        <summary className="cursor-pointer list-none flex items-center justify-between px-3 py-2 rounded-lg font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-secondary)]">
                                            <span>{cat.nombre}</span>
                                            <ChevronRight
                                                size={18}
                                                className="text-[var(--color-text-tertiary)] transition-transform group-open:rotate-90 group-hover:text-[var(--color-text-secondary)]"
                                            />
                                        </summary>

                                        <ul className="pl-5 mt-2 space-y-1">
                                            {subcategories.map((sub) => (
                                                <li key={sub._id}>
                                                    <Link
                                                        href={`/productos?category=${sub.slug}`}
                                                        className="block px-3 py-2 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)] transition"
                                                        onClick={handleToggle}
                                                    >
                                                        {sub.nombre}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </details>
                                </div>
                            );
                        })}
                    </div>
                </ScrollArea>
            </SheetContent>
        </Sheet>
    );
}

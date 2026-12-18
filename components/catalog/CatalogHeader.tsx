"use client";

// File: frontend/components/catalog/CatalogHeader.tsx
import { ArrowUpDown } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import PageHeader from "@/components/store/PageHeader";
import { useCatalogNav } from "./hooks/useCatalogNav";
import { cn } from "@/lib/utils";

export type TitlePart = {
    text: string;
    italic?: boolean;
};

interface Props {
    title: TitlePart[];
    totalProducts: number;
    breadcrumbs: { label: string; href: string }[];
}

const SORT_OPTIONS = [
    { value: "relevancia", label: "Relevancia" },
    { value: "recientes", label: "Más recientes" },
    { value: "price-asc", label: "Precio: menor a mayor" },
    { value: "price-desc", label: "Precio: mayor a menor" },
    { value: "name-asc", label: "Nombre: A - Z" },
];

export default function CatalogHeader({ title, totalProducts, breadcrumbs }: Props) {
    const { updateFilter, searchParams } = useCatalogNav();
    const currentSort = searchParams.get("sort") || "recientes";

    return (
        <PageHeader
            breadcrumbs={breadcrumbs}
            title={
                <>
                    {title.map((part, i) => (
                        <span
                            key={i}
                            className={cn(part.italic && "font-light text-[var(--color-text-tertiary)]")}
                        >
                            {part.text}{" "}
                        </span>
                    ))}
                </>
            }
            meta={`${totalProducts} ${totalProducts === 1 ? "modelo" : "modelos"}`}
            actions={
                <div className="hidden md:flex">
                    <div className="relative flex items-center">
                        <ArrowUpDown className="pointer-events-none absolute left-3.5 z-10 h-3.5 w-3.5 text-[var(--color-text-tertiary)]" />
                        <Select value={currentSort} onValueChange={(val) => updateFilter("sort", val)}>
                            <SelectTrigger className="h-10 w-[220px] rounded-xl border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] pl-10 pr-4 text-[13px] font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-hover)]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent
                                align="end"
                                className="rounded-xl border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] p-1 shadow-2xl shadow-black/5"
                            >
                                {SORT_OPTIONS.map((opt) => (
                                    <SelectItem key={opt.value} value={opt.value} className="rounded-lg text-[13px]">
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            }
        />
    );
}

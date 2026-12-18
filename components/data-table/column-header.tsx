"use client";

import type { Column } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";

type DataTableColumnHeaderProps<TData, TValue> = {
    column: Column<TData, TValue>;
    title: string;
    className?: string;
};

/** Cabecera ordenable: muestra la dirección actual y alterna asc → desc → sin orden. */
export function DataTableColumnHeader<TData, TValue>({ column, title, className }: DataTableColumnHeaderProps<TData, TValue>) {
    if (!column.getCanSort()) return <span className={className}>{title}</span>;

    const sorted = column.getIsSorted();
    const Icon = sorted === "desc" ? ArrowDown : sorted === "asc" ? ArrowUp : ChevronsUpDown;

    return (
        <Button
            variant="ghost"
            size="sm"
            className={`-ml-3 h-8 data-[state=open]:bg-accent ${className ?? ""}`}
            onClick={() => column.toggleSorting(sorted === "asc")}
            aria-label={`Ordenar por ${title}`}
        >
            {title}
            <Icon className={`ml-1 size-3.5 ${sorted ? "text-foreground" : "text-muted-foreground"}`} />
        </Button>
    );
}

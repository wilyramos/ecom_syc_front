"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FilterKey = "numeroCompra" | "proveedor" | "fecha" | "total";

export default function ComprasFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const [filters, setFilters] = useState<Record<FilterKey, string>>({
        numeroCompra: searchParams.get("numeroCompra") || "",
        proveedor: searchParams.get("proveedor") || "",
        fecha: searchParams.get("fecha") || "",
        total: searchParams.get("total") || "",
    });

    const pushFilters = useDebouncedCallback((next: Record<FilterKey, string>) => {
        const params = new URLSearchParams();
        Object.entries(next).forEach(([key, value]) => {
            if (value.trim()) params.set(key, value);
        });
        router.push(`${pathname}?${params.toString()}`);
    }, 400);

    const setFilter = (key: FilterKey, value: string) => {
        // N° de compra y total solo aceptan dígitos
        if ((key === "numeroCompra" || key === "total") && !/^\d*$/.test(value)) return;

        const next = { ...filters, [key]: value };
        setFilters(next);
        pushFilters(next);
    };

    const clearFilters = () => {
        setFilters({ numeroCompra: "", proveedor: "", fecha: "", total: "" });
        router.push(pathname);
    };

    const hasFilters = Object.values(filters).some((value) => value.trim() !== "");

    return (
        <div className="flex flex-col gap-4 rounded-md border p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-numeroCompra">N° de compra</Label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="f-numeroCompra"
                            className="pl-9"
                            inputMode="numeric"
                            placeholder="Ej. 1024"
                            value={filters.numeroCompra}
                            onChange={(e) => setFilter("numeroCompra", e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-proveedor">Proveedor</Label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="f-proveedor"
                            className="pl-9"
                            placeholder="Buscar proveedor"
                            value={filters.proveedor}
                            onChange={(e) => setFilter("proveedor", e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-fecha">Fecha</Label>
                    <Input id="f-fecha" type="date" value={filters.fecha} onChange={(e) => setFilter("fecha", e.target.value)} />
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-total">Total</Label>
                    <Input
                        id="f-total"
                        inputMode="numeric"
                        placeholder="Ej. 350"
                        value={filters.total}
                        onChange={(e) => setFilter("total", e.target.value)}
                    />
                </div>
            </div>

            {hasFilters && (
                <div className="flex justify-end">
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                        <X />
                        Limpiar filtros
                    </Button>
                </div>
            )}
        </div>
    );
}

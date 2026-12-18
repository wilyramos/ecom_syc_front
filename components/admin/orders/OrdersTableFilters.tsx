"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type FilterKey = "pedido" | "fecha" | "fechaFin" | "estadoPago" | "estadoEnvio" | "montoMin" | "montoMax";
type Filters = Record<FilterKey, string>;

const ALL = "all";

const PAYMENT_OPTIONS = [
    { value: "pending", label: "Pendiente" },
    { value: "approved", label: "Aprobado" },
    { value: "rejected", label: "Rechazado" },
    { value: "refunded", label: "Reembolsado" },
];

const SHIPPING_OPTIONS = [
    { value: "awaiting_payment", label: "Pendiente de pago" },
    { value: "processing", label: "Procesando" },
    { value: "shipped", label: "Enviado" },
    { value: "delivered", label: "Entregado" },
    { value: "canceled", label: "Cancelado" },
    { value: "paid_but_out_of_stock", label: "Sin stock" },
];

export default function OrdersTableFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [filters, setFilters] = useState<Filters>({
        pedido: searchParams.get("pedido") || "",
        fecha: searchParams.get("fecha") || "",
        fechaFin: searchParams.get("fechaFin") || "",
        estadoPago: searchParams.get("estadoPago") || "",
        estadoEnvio: searchParams.get("estadoEnvio") || "",
        montoMin: searchParams.get("montoMin") || "",
        montoMax: searchParams.get("montoMax") || "",
    });

    const pushFilters = useDebouncedCallback((next: Filters) => {
        const params = new URLSearchParams();
        Object.entries(next).forEach(([key, value]) => {
            if (value.trim() !== "") params.set(key, value);
        });
        router.push(`/admin/orders?${params.toString()}`);
    }, 400);

    const setFilter = (key: FilterKey, value: string) => {
        const next = { ...filters, [key]: value };
        setFilters(next);
        pushFilters(next);
    };

    const clearFilters = () => {
        setFilters({ pedido: "", fecha: "", fechaFin: "", estadoPago: "", estadoEnvio: "", montoMin: "", montoMax: "" });
        router.push("/admin/orders");
    };

    const hasActiveFilters = Object.values(filters).some((value) => value.trim() !== "");

    return (
        <div className="flex flex-col gap-4 rounded-md border p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-pedido">Nº pedido</Label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="f-pedido"
                            className="pl-9"
                            placeholder="Buscar pedido"
                            value={filters.pedido}
                            onChange={(e) => setFilter("pedido", e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-fecha">Desde</Label>
                    <Input id="f-fecha" type="date" value={filters.fecha} onChange={(e) => setFilter("fecha", e.target.value)} />
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-fechaFin">Hasta</Label>
                    <Input
                        id="f-fechaFin"
                        type="date"
                        value={filters.fechaFin}
                        disabled={!filters.fecha}
                        onChange={(e) => setFilter("fechaFin", e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <Label>Estado de pago</Label>
                    <Select value={filters.estadoPago || ALL} onValueChange={(v) => setFilter("estadoPago", v === ALL ? "" : v)}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Estado de pago" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL}>Todos</SelectItem>
                            {PAYMENT_OPTIONS.map((o) => (
                                <SelectItem key={o.value} value={o.value}>
                                    {o.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex flex-col gap-2">
                    <Label>Estado de envío</Label>
                    <Select value={filters.estadoEnvio || ALL} onValueChange={(v) => setFilter("estadoEnvio", v === ALL ? "" : v)}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Estado de envío" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL}>Todos</SelectItem>
                            {SHIPPING_OPTIONS.map((o) => (
                                <SelectItem key={o.value} value={o.value}>
                                    {o.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-montoMin">Monto mínimo</Label>
                    <Input
                        id="f-montoMin"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={filters.montoMin}
                        onChange={(e) => setFilter("montoMin", e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="f-montoMax">Monto máximo</Label>
                    <Input
                        id="f-montoMax"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={filters.montoMax}
                        onChange={(e) => setFilter("montoMax", e.target.value)}
                    />
                </div>
            </div>

            {hasActiveFilters && (
                <div className="flex justify-end">
                    <Button variant="ghost" onClick={clearFilters}>
                        Limpiar filtros
                    </Button>
                </div>
            )}
        </div>
    );
}

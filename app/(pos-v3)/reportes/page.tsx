"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertCircle, CalendarDays, DollarSign, Package, ShoppingCart, TrendingUp, type LucideIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { getDashboardStatsAction, type DashboardStats, type ReportFilters } from "@/actions/report-actions";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const METHOD_COLORS: Record<string, string> = {
    CASH: "#10B981",
    CARD: "#3B82F6",
    YAPE: "#8B5CF6",
    PLIN: "#F59E0B",
    TRANSFER: "#64748B",
};

const PERIOD_OPTIONS = [
    { value: "today", label: "Hoy" },
    { value: "week", label: "7 días" },
    { value: "month", label: "Este mes" },
    { value: "year", label: "Este año" },
];

interface TopProduct {
    _id: string;
    name: string;
    image?: string;
    soldUnits: number;
    revenue: number;
}

const formatMoney = (amount: number) =>
    new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(amount || 0);

const formatYMD = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
};

export default function ReportesPage() {
    const [period, setPeriod] = useState<string>("today");
    const [loading, setLoading] = useState<boolean>(true);
    const [data, setData] = useState<DashboardStats | null>(null);
    const [customRange, setCustomRange] = useState<DateRange | undefined>(undefined);

    useEffect(() => {
        let isMounted = true;

        const fetchStats = async () => {
            setLoading(true);
            const filters: ReportFilters = {};

            if (period === "custom" && customRange?.from && customRange?.to) {
                filters.startDate = formatYMD(customRange.from);
                filters.endDate = formatYMD(customRange.to);
            } else {
                filters.period = period;
            }

            const res = await getDashboardStatsAction(filters);
            if (isMounted) {
                if (res.success && res.data) setData(res.data);
                setLoading(false);
            }
        };

        fetchStats();
        return () => {
            isMounted = false;
        };
    }, [period, customRange]);

    const handleRangeChange = (range: DateRange | undefined) => {
        setCustomRange(range);
        if (range?.from && range?.to) setPeriod("custom");
    };

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
            <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight">Reportes</h1>
                    <p className="text-sm text-muted-foreground">Resumen de ventas, utilidad e inventario.</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <ToggleGroup
                        type="single"
                        variant="outline"
                        value={period === "custom" ? "" : period}
                        onValueChange={(value) => {
                            if (!value) return;
                            setCustomRange(undefined);
                            setPeriod(value);
                        }}
                    >
                        {PERIOD_OPTIONS.map((option) => (
                            <ToggleGroupItem key={option.value} value={option.value}>
                                {option.label}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>

                    <DateRangePicker value={customRange} onChange={handleRangeChange} placeholder="Personalizado" />
                </div>
            </header>

            {loading ? (
                <ReportsSkeleton />
            ) : !data ? (
                <Alert variant="destructive">
                    <AlertCircle />
                    <AlertDescription>No se pudieron cargar los reportes. Intenta de nuevo en un momento.</AlertDescription>
                </Alert>
            ) : (
                <>
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        <KpiCard title="Ventas totales" value={formatMoney(data.summary.totalSales)} icon={DollarSign} />
                        <KpiCard title="Utilidad bruta" value={formatMoney(data.summary.netProfit)} icon={TrendingUp} />
                        <KpiCard
                            title="Operaciones"
                            value={data.summary.totalOrders.toString()}
                            icon={ShoppingCart}
                            subtitle={`${data.summary.totalUnits} unidades vendidas`}
                        />
                        <KpiCard
                            title="Valor de inventario"
                            value={formatMoney(data.summary.inventoryValue)}
                            icon={Package}
                            subtitle={`${data.summary.lowStockCount} ítems con stock bajo`}
                            alert={data.summary.lowStockCount > 0}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <CalendarDays className="size-4" />
                                    Ingresos por fecha
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-72 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={data.salesByDate} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                            <XAxis
                                                dataKey="date"
                                                tickFormatter={(str: string) => {
                                                    const parts = str.split("-");
                                                    return parts.length === 3 ? `${parts[2]}/${parts[1]}` : str;
                                                }}
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fontSize: 11 }}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fontSize: 11 }}
                                                tickFormatter={(val: number) => `S/${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}`}
                                            />
                                            <Tooltip
                                                formatter={(value: number) => [formatMoney(value), "Total venta"]}
                                                labelFormatter={(label: string) => `Fecha: ${label}`}
                                            />
                                            <Bar dataKey="total" fill="currentColor" className="fill-foreground" radius={[6, 6, 0, 0]} maxBarSize={50} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Ingresos por método de pago</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-72 min-h-[250px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={data.salesByMethod}
                                                cx="50%"
                                                cy="45%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="amount"
                                                nameKey="method"
                                                stroke="none"
                                            >
                                                {data.salesByMethod.map((entry: { method: string; amount: number }, index: number) => (
                                                    <Cell key={`cell-${index}`} fill={METHOD_COLORS[entry.method] || "#000"} />
                                                ))}
                                            </Pie>
                                            <Tooltip formatter={(value: number) => formatMoney(value)} />
                                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="size-4" />
                                Top 10 productos más vendidos
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-12">#</TableHead>
                                        <TableHead>Producto</TableHead>
                                        <TableHead className="text-right">Unidades</TableHead>
                                        <TableHead className="text-right">Ingreso</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {data.topProducts.map((prod: TopProduct, index: number) => (
                                        <TableRow key={prod._id}>
                                            <TableCell className="font-medium">{index + 1}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    {prod.image ? (
                                                        <Image src={prod.image} alt={prod.name} width={36} height={36} className="size-9 rounded-md border object-contain" />
                                                    ) : (
                                                        <div className="flex size-9 items-center justify-center rounded-md border">
                                                            <Package className="size-4 text-muted-foreground" />
                                                        </div>
                                                    )}
                                                    <span className="line-clamp-2 font-medium">{prod.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant="secondary">{prod.soldUnits} uds</Badge>
                                            </TableCell>
                                            <TableCell className="text-right tabular-nums">{formatMoney(prod.revenue)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
}

function ReportsSkeleton() {
    return (
        <div role="status" aria-busy="true" className="flex flex-col gap-6">
            <span className="sr-only">Cargando reportes…</span>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-28 w-full" />
                ))}
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <Skeleton className="h-96 lg:col-span-2" />
                <Skeleton className="h-96" />
            </div>
        </div>
    );
}

function KpiCard({
    title,
    value,
    icon: Icon,
    subtitle,
    alert,
}: {
    title: string;
    value: string;
    icon: LucideIcon;
    subtitle?: string;
    alert?: boolean;
}) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <Icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
                <span className="text-2xl font-semibold tabular-nums">{value}</span>
                {subtitle && (
                    <span className={alert ? "flex items-center gap-1 text-xs text-destructive" : "text-xs text-muted-foreground"}>
                        {alert && <AlertCircle className="size-3" />}
                        {subtitle}
                    </span>
                )}
            </CardContent>
        </Card>
    );
}

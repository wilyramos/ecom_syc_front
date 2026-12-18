"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const REPORT_TABS = [
    { href: "/admin/reports", label: "Resumen" },
    { href: "/admin/reports/sales", label: "Ventas" },
    { href: "/admin/reports/sales/products", label: "Productos" },
    { href: "/admin/reports/sales/vendors", label: "Vendedores" },
    { href: "/admin/reports/orders", label: "Pedidos" },
    { href: "/admin/reports/orders/payments", label: "Pagos" },
    { href: "/admin/reports/orders/status", label: "Estados" },
];

/** Pestañas de navegación entre informes. La activa es la ruta más específica que coincida. */
export default function ReportsTabs() {
    const pathname = usePathname();
    const active =
        [...REPORT_TABS]
            .sort((a, b) => b.href.length - a.href.length)
            .find((tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`))?.href ?? "/admin/reports";

    return (
        <Tabs value={active}>
            <TabsList className="h-auto w-full max-w-full flex-nowrap justify-start overflow-x-auto">
                {REPORT_TABS.map((tab) => (
                    <TabsTrigger key={tab.href} value={tab.href} asChild>
                        <Link href={tab.href}>{tab.label}</Link>
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}

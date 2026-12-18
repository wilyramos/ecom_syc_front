import {
    BarChart3,
    Images,
    Layers,
    LayoutDashboard,
    Library,
    Package2,
    ReceiptText,
    Shapes,
    Store,
    Tags,
    Users2,
    type LucideIcon,
} from "lucide-react";

export type ToneKey = "operacion" | "catalogo" | "marketing" | "gestion";

export type NavItem = { href: string; label: string; description: string; icon: LucideIcon };
export type NavGroup = { label: string; tone: ToneKey; items: NavItem[] };

/**
 * Un color por sección. Las clases van completas (no armadas con template strings)
 * para que Tailwind las detecte.
 */
export const TONES: Record<
    ToneKey,
    { dot: string; icon: string; chip: string; active: string; hover: string }
> = {
    operacion: {
        dot: "bg-sky-500",
        icon: "text-sky-600 dark:text-sky-400",
        chip: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
        active: "data-[active=true]:bg-sky-100 data-[active=true]:text-sky-900 dark:data-[active=true]:bg-sky-500/15 dark:data-[active=true]:text-sky-100",
        hover: "hover:border-sky-300 dark:hover:border-sky-500/50",
    },
    catalogo: {
        dot: "bg-violet-500",
        icon: "text-violet-600 dark:text-violet-400",
        chip: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
        active: "data-[active=true]:bg-violet-100 data-[active=true]:text-violet-900 dark:data-[active=true]:bg-violet-500/15 dark:data-[active=true]:text-violet-100",
        hover: "hover:border-violet-300 dark:hover:border-violet-500/50",
    },
    marketing: {
        dot: "bg-rose-500",
        icon: "text-rose-600 dark:text-rose-400",
        chip: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
        active: "data-[active=true]:bg-rose-100 data-[active=true]:text-rose-900 dark:data-[active=true]:bg-rose-500/15 dark:data-[active=true]:text-rose-100",
        hover: "hover:border-rose-300 dark:hover:border-rose-500/50",
    },
    gestion: {
        dot: "bg-emerald-500",
        icon: "text-emerald-600 dark:text-emerald-400",
        chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
        active: "data-[active=true]:bg-emerald-100 data-[active=true]:text-emerald-900 dark:data-[active=true]:bg-emerald-500/15 dark:data-[active=true]:text-emerald-100",
        hover: "hover:border-emerald-300 dark:hover:border-emerald-500/50",
    },
};

export const ADMIN_NAV: NavGroup[] = [
    {
        label: "Operación",
        tone: "operacion",
        items: [
            { href: "/admin", label: "Dashboard", description: "Resumen general", icon: LayoutDashboard },
            { href: "/admin/orders", label: "Pedidos", description: "Revisa y gestiona las órdenes", icon: ReceiptText },
            { href: "/admin/products", label: "Productos", description: "Inventario, precios y stock", icon: Package2 },
            { href: "/pos", label: "Punto de venta", description: "Registra ventas en tienda", icon: Store },
        ],
    },
    {
        label: "Catálogo",
        tone: "catalogo",
        items: [
            { href: "/admin/brands", label: "Marcas", description: "Administra las marcas", icon: Tags },
            { href: "/admin/lines", label: "Líneas", description: "Líneas de cada marca", icon: Layers },
            { href: "/admin/products/category", label: "Categorías", description: "Organiza el catálogo", icon: Shapes },
        ],
    },
    {
        label: "Marketing",
        tone: "marketing",
        items: [
            { href: "/admin/slider", label: "Slider", description: "Banners de la página principal", icon: Images },
            { href: "/admin/collections", label: "Colecciones", description: "Agrupa productos destacados", icon: Library },
        ],
    },
    {
        label: "Gestión",
        tone: "gestion",
        items: [
            { href: "/admin/reports", label: "Reportes", description: "Ventas y rendimiento", icon: BarChart3 },
            { href: "/admin/users", label: "Usuarios", description: "Cuentas del sistema", icon: Users2 },
        ],
    },
];
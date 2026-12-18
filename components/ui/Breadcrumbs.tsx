// Migas de pan: usa los componentes de shadcn/ui y añade JSON-LD (BreadcrumbList) para SEO.
import Link from "next/link";
import { Home } from "lucide-react";
import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

interface BreadcrumbEntry {
    label: string;
    href: string;
}

interface Props {
    items: BreadcrumbEntry[];
    current?: string;
    className?: string;
}

export default function Breadcrumbs({ items, current, className }: Props) {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://sycmobile.pe";

    // Si hay más de 4 niveles mostramos primero, elipsis y último.
    const shouldCollapse = items.length > 4;
    const collapsed: (BreadcrumbEntry | "ellipsis")[] = shouldCollapse
        ? [items[0], "ellipsis", items[items.length - 1]]
        : items;

    const schemaItems = [
        { "@type": "ListItem", position: 1, name: "Inicio", item: baseUrl },
        ...items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 2,
            name: item.label,
            item: `${baseUrl}${item.href}`,
        })),
    ];

    if (current) {
        schemaItems.push({
            "@type": "ListItem",
            position: schemaItems.length + 1,
            name: current,
            item: typeof window !== "undefined" ? window.location.href : `${baseUrl}/#`,
        });
    }

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: schemaItems,
    };

    return (
        <Breadcrumb className={cn("w-full overflow-hidden px-2", className)}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <BreadcrumbList className="flex-nowrap whitespace-nowrap text-xs text-[var(--store-text-muted)]">
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/" title="Ir al inicio" className="hover:text-[var(--store-primary)]">
                            <Home className="size-3.5" />
                            <span className="sr-only">Inicio</span>
                        </Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>

                {collapsed.map((entry, index) => (
                    <BreadcrumbItemWithSeparator key={entry === "ellipsis" ? `ellipsis-${index}` : `${entry.label}-${index}`}>
                        {entry === "ellipsis" ? (
                            <BreadcrumbEllipsis className="size-6" />
                        ) : (
                            <BreadcrumbLink asChild className="min-w-0 max-w-[100px] truncate font-medium sm:max-w-[180px]">
                                <Link href={entry.href}>{entry.label}</Link>
                            </BreadcrumbLink>
                        )}
                    </BreadcrumbItemWithSeparator>
                ))}

                {current && (
                    <>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem className="sr-only">
                            <BreadcrumbPage>{current}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </>
                )}
            </BreadcrumbList>
        </Breadcrumb>
    );
}

/** Separador y item como hermanos dentro de la lista (HTML válido: <li> no puede anidarse en <li>). */
function BreadcrumbItemWithSeparator({ children }: { children: React.ReactNode }) {
    return (
        <>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">{children}</BreadcrumbItem>
        </>
    );
}

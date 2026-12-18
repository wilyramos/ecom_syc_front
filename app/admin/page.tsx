import Link from "next/link";
import { ChevronRight, ShieldAlert } from "lucide-react";
import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import { ADMIN_NAV, TONES, type NavItem } from "@/components/admin/admin-nav";
import { cn } from "@/lib/utils";

// Accesos que no están en el menú lateral pero sí en el dashboard.
const EXTRAS: Record<string, NavItem[]> = {
    Gestión: [
        {
            href: "/admin/users/roles",
            label: "Roles y permisos",
            description: "Define qué puede hacer cada rol",
            icon: ShieldAlert,
        },
    ],
};

export default function AdminPage() {
    return (
        <AdminPageWrapper title="Panel de administración" showBackButton={false}>
            <div className="grid gap-8 lg:grid-cols-2">
                {ADMIN_NAV.map((group) => {
                    const tone = TONES[group.tone];
                    const items = [
                        ...group.items.filter((item) => item.href !== "/admin"),
                        ...(EXTRAS[group.label] ?? []),
                    ];

                    return (
                        <section key={group.label} aria-labelledby={`section-${group.tone}`} className="flex flex-col gap-3">
                            <h2 id={`section-${group.tone}`} className="flex items-center gap-2 text-sm font-semibold">
                                <span className={cn("size-2 rounded-full", tone.dot)} aria-hidden />
                                {group.label}
                            </h2>
                            <div className="grid gap-2">
                                {items.map(({ href, label, description, icon: Icon }) => (
                                    <Link
                                        key={href}
                                        href={href}
                                        className={cn(
                                            "group flex items-center gap-4 rounded-xl border bg-card p-4 transition-colors",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                            tone.hover,
                                        )}
                                    >
                                        <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", tone.chip)}>
                                            <Icon className="size-5" />
                                        </span>
                                        <span className="flex min-w-0 flex-1 flex-col">
                                            <span className="truncate text-sm font-medium">{label}</span>
                                            <span className="truncate text-xs text-muted-foreground">{description}</span>
                                        </span>
                                        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                                    </Link>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>
        </AdminPageWrapper>
    );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronsUpDown, LogOut, UserCircle } from "lucide-react";
import { logout } from "@/actions/logout-user-action";
import type { User } from "@/src/schemas";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import { ADMIN_NAV, TONES } from "@/components/admin/admin-nav";

// Se mantiene por compatibilidad con imports existentes.
// En componentes de servidor conviene importar desde "@/components/admin/admin-nav".
export { ADMIN_NAV };

const isActivePath = (pathname: string, href: string) =>
    href === "/admin" || href === "/pos" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

export default function AdminSidebar({ user }: { user: User }) {
    const pathname = usePathname();
    const initial = user?.nombre?.charAt(0).toUpperCase() ?? "?";

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin">
                                <Logo size="sm" className="h-8" />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                {ADMIN_NAV.map((group) => {
                    const tone = TONES[group.tone];
                    const groupActive = group.items.some((item) => isActivePath(pathname, item.href));
                    return (
                        <Collapsible key={group.label} defaultOpen={groupActive} className="group/collapsible">
                            <SidebarGroup>
                                <SidebarGroupLabel asChild>
                                    <CollapsibleTrigger className="gap-2 text-xs font-semibold text-foreground/70">
                                        <span className={cn("size-2 shrink-0 rounded-full", tone.dot)} aria-hidden />
                                        {group.label}
                                        <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                                    </CollapsibleTrigger>
                                </SidebarGroupLabel>
                                <CollapsibleContent>
                                    <SidebarGroupContent>
                                        <SidebarMenu>
                                            {group.items.map((item) => (
                                                <SidebarMenuItem key={item.href}>
                                                    <SidebarMenuButton
                                                        asChild
                                                        isActive={isActivePath(pathname, item.href)}
                                                        tooltip={item.label}
                                                        className={tone.active}
                                                    >
                                                        <Link href={item.href}>
                                                            <item.icon className={tone.icon} />
                                                            <span>{item.label}</span>
                                                        </Link>
                                                    </SidebarMenuButton>
                                                </SidebarMenuItem>
                                            ))}
                                        </SidebarMenu>
                                    </SidebarGroupContent>
                                </CollapsibleContent>
                            </SidebarGroup>
                        </Collapsible>
                    );
                })}
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton size="lg">
                                    <Avatar className="size-8 rounded-lg">
                                        <AvatarFallback className="rounded-lg bg-primary/10 font-medium text-primary">
                                            {initial}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="grid flex-1 text-left text-sm leading-tight">
                                        <span className="truncate font-medium">{user?.nombre}</span>
                                        <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
                                    </div>
                                    <ChevronsUpDown className="ml-auto size-4" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side="top" align="start" className="w-(--radix-dropdown-menu-trigger-width) min-w-56">
                                <DropdownMenuLabel className="truncate">{user?.email}</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/admin/profile">
                                        <UserCircle />
                                        Mi perfil
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => logout()}>
                                    <LogOut />
                                    Cerrar sesión
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}
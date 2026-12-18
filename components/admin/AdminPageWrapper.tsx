import type { ReactNode } from "react";
import Link from "next/link";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import BackButton from "@/components/ui/BackButton";

type BreadcrumbEntry = { label: string; href: string };

type AdminPageWrapperProps = {
    title: string;
    description?: string;
    children: ReactNode;
    breadcrumbItems?: BreadcrumbEntry[];
    breadcrumbCurrent?: string;
    showBackButton?: boolean;
    actions?: ReactNode;
};

/** Plantilla de página del admin: migas, título, acciones y contenido. Solo compone componentes de shadcn/ui. */
export default function AdminPageWrapper({
    title,
    description,
    children,
    breadcrumbItems = [],
    breadcrumbCurrent,
    showBackButton = true,
    actions,
}: AdminPageWrapperProps) {
    const hasBreadcrumb = breadcrumbItems.length > 0 || Boolean(breadcrumbCurrent);

    return (
        <div className="flex w-full min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-3">
                {hasBreadcrumb && (
                    <Breadcrumb>
                        <BreadcrumbList>
                            {breadcrumbItems.map((item) => (
                                <BreadcrumbItem key={item.href}>
                                    <BreadcrumbLink asChild>
                                        <Link href={item.href}>{item.label}</Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                            )).flatMap((el, i) => (i === 0 ? [el] : [<BreadcrumbSeparator key={`sep-${i}`} />, el]))}
                            {breadcrumbCurrent && (
                                <>
                                    <BreadcrumbSeparator />
                                    <BreadcrumbItem>
                                        <BreadcrumbPage>{breadcrumbCurrent}</BreadcrumbPage>
                                    </BreadcrumbItem>
                                </>
                            )}
                        </BreadcrumbList>
                    </Breadcrumb>
                )}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                        {description && <p className="text-sm text-muted-foreground">{description}</p>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {actions}
                        {showBackButton && <BackButton />}
                    </div>
                </div>
            </div>

            <div className="w-full">{children}</div>
        </div>
    );
}

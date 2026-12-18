"use client";

// Paginación de listados basada en URL (?page=&limit=). Usa los componentes de shadcn/ui.
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
} from "@/components/ui/pagination";

type DataPaginationProps = {
    currentPage: number;
    totalPages: number;
    limit?: number;
    pathname: string;
};

type PageToken = number | "ellipsis";

function buildPageTokens(currentPage: number, totalPages: number): PageToken[] {
    const tokens: PageToken[] = [];
    const add = (page: number) => {
        if (page >= 1 && page <= totalPages && !tokens.includes(page)) tokens.push(page);
    };

    // Primera página, ventana alrededor de la actual y última página.
    add(1);
    if (currentPage > 4) tokens.push("ellipsis");
    for (let p = Math.max(2, currentPage - 1); p <= Math.min(totalPages - 1, currentPage + 1); p++) add(p);
    if (currentPage < totalPages - 3) tokens.push("ellipsis");
    add(totalPages);

    return tokens;
}

export default function DataPagination({ currentPage, totalPages, limit = 10, pathname }: DataPaginationProps) {
    const searchParams = useSearchParams();

    if (totalPages <= 1) return null;

    const hrefFor = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());
        params.set("limit", limit.toString());
        return `${pathname}?${params.toString()}`;
    };

    const hasPrev = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
        <div className="flex w-full justify-center pt-2">
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationLink
                            href={hasPrev ? hrefFor(currentPage - 1) : undefined}
                            aria-label="Página anterior"
                            aria-disabled={!hasPrev}
                            className={!hasPrev ? "pointer-events-none opacity-50" : undefined}
                            size="default"
                        >
                            <ChevronLeft className="size-4" />
                        </PaginationLink>
                    </PaginationItem>

                    {buildPageTokens(currentPage, totalPages).map((token, index) =>
                        token === "ellipsis" ? (
                            <PaginationItem key={`ellipsis-${index}`}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        ) : (
                            <PaginationItem key={token}>
                                <PaginationLink href={hrefFor(token)} isActive={token === currentPage} aria-label={`Página ${token}`}>
                                    {token}
                                </PaginationLink>
                            </PaginationItem>
                        )
                    )}

                    <PaginationItem>
                        <PaginationLink
                            href={hasNext ? hrefFor(currentPage + 1) : undefined}
                            aria-label="Página siguiente"
                            aria-disabled={!hasNext}
                            className={!hasNext ? "pointer-events-none opacity-50" : undefined}
                            size="default"
                        >
                            <ChevronRight className="size-4" />
                        </PaginationLink>
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    );
}

"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type {
    ColumnFiltersState,
    OnChangeFn,
    PaginationState,
    SortingState,
} from "@tanstack/react-table";

type UseTableUrlStateOptions = {
    /** Columnas filtrables. Cada una se guarda en la URL como `f_<id>=valor`. */
    filterIds?: string[];
    defaultPageSize?: number;
};

/**
 * Sincroniza paginación, orden y filtros de una tabla con la URL.
 * Permite recargar, compartir y navegar atrás sin perder el estado.
 * Pensado para tablas con datos paginados en el servidor (?page=&limit=&sort=&f_<id>=).
 */
export function useDataTableUrlState({ filterIds = [], defaultPageSize = 10 }: UseTableUrlStateOptions = {}) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Number(searchParams.get("limit")) || defaultPageSize;

    const sorting: SortingState = useMemo(() => {
        const raw = searchParams.get("sort");
        if (!raw) return [];
        const [id, dir] = raw.split(".");
        return id ? [{ id, desc: dir === "desc" }] : [];
    }, [searchParams]);

    const columnFilters: ColumnFiltersState = useMemo(
        () =>
            filterIds
                .map((id) => ({ id, value: searchParams.get(`f_${id}`) }))
                .filter((f): f is { id: string; value: string } => Boolean(f.value))
                .map((f) => ({ id: f.id, value: f.value })),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [searchParams, filterIds.join("|")]
    );

    const write = useCallback(
        (mutate: (params: URLSearchParams) => void) => {
            const params = new URLSearchParams(searchParams.toString());
            mutate(params);
            const qs = params.toString();
            router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
        },
        [pathname, router, searchParams]
    );

    const onPaginationChange: OnChangeFn<PaginationState> = useCallback(
        (updater) => {
            const current: PaginationState = { pageIndex: page - 1, pageSize: limit };
            const next = typeof updater === "function" ? updater(current) : updater;
            write((p) => {
                p.set("page", String(next.pageIndex + 1));
                p.set("limit", String(next.pageSize));
            });
        },
        [page, limit, write]
    );

    const onSortingChange: OnChangeFn<SortingState> = useCallback(
        (updater) => {
            const next = typeof updater === "function" ? updater(sorting) : updater;
            write((p) => {
                const first = next[0];
                if (first) p.set("sort", `${first.id}.${first.desc ? "desc" : "asc"}`);
                else p.delete("sort");
                p.set("page", "1");
            });
        },
        [sorting, write]
    );

    const onColumnFiltersChange: OnChangeFn<ColumnFiltersState> = useCallback(
        (updater) => {
            const next = typeof updater === "function" ? updater(columnFilters) : updater;
            write((p) => {
                filterIds.forEach((id) => p.delete(`f_${id}`));
                next.forEach((f) => {
                    if (f.value !== undefined && f.value !== null && String(f.value).trim() !== "") {
                        p.set(`f_${f.id}`, String(f.value));
                    }
                });
                p.set("page", "1");
            });
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [columnFilters, filterIds.join("|"), write]
    );

    return {
        pagination: { pageIndex: page - 1, pageSize: limit } as PaginationState,
        onPaginationChange,
        sorting,
        onSortingChange,
        columnFilters,
        onColumnFiltersChange,
    };
}

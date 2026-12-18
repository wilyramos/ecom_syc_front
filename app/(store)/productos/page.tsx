// File: frontend/app/(store)/productos/page.tsx

import { Suspense } from "react";

import ProductResults from "@/components/home/product/ProductResults";
import ProductGridSkeleton from "@/components/store/ProductGridSkeleton";

type SearchParams = Promise<{
    category?: string;
    priceRange?: string;
    page?: string;
    limit?: string;
    sort?: string;
    query?: string;
    [key: string]: string | string[] | undefined;
}>;

export default async function PageProducts({
    searchParams
}: {
    searchParams: SearchParams;
}) {
    const { category, priceRange, page, limit, sort, query, ...rest } =
        await searchParams;

    const limitNumber = limit ? parseInt(limit) : 24;

    // El contenedor y el espaciado los gestiona ProductResults (StoreContainer)
    return (
        <Suspense fallback={<ProductGridSkeleton />}>
            <ProductResults
                category={category}
                priceRange={priceRange}
                page={page}
                limit={limitNumber}
                sort={sort}
                query={query}
                {...rest}
            />
        </Suspense>
    );
}

import { Suspense } from "react";
import SalesReportsResultsAdmin from "@/components/admin/reports/SalesReportsResultsAdmin";
import { ReportContentSkeleton } from "@/components/skeletons/admin-page-skeleton";

export default async function SalesGeneralPage({ searchParams }: { 
    searchParams: Promise<{ startDate?: string; endDate?: string }> 
}) {
    const { startDate, endDate } = await searchParams;
    return (
        <Suspense fallback={<ReportContentSkeleton />}>
            <SalesReportsResultsAdmin startDate={startDate} endDate={endDate} />
        </Suspense>
    );
}
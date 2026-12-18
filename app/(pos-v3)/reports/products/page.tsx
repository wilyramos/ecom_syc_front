import { Suspense } from "react";
import SalesReportProductAdmin from "@/components/admin/reports/SalesReportProductAdmin";
import { ReportContentSkeleton } from "@/components/skeletons/admin-page-skeleton";

export default async function SalesProductsPage({ searchParams }: { 
    searchParams: Promise<{ startDate?: string; endDate?: string }> 
}) {
    const { startDate, endDate } = await searchParams;
    return (
        <Suspense fallback={<ReportContentSkeleton />}>
            <SalesReportProductAdmin startDate={startDate} endDate={endDate} />
        </Suspense>
    );
}
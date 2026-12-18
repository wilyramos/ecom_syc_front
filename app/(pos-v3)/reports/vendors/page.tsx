import { Suspense } from "react";
import ReportByVenderosAdmin from "@/components/admin/reports/ReportByVenderosAdmin";
import { ReportContentSkeleton } from "@/components/skeletons/admin-page-skeleton";

export default async function SalesVendorsPage({ searchParams }: {
    searchParams: Promise<{ startDate?: string; endDate?: string }>
}) {
    const { startDate, endDate } = await searchParams;
    return (
        <Suspense fallback={<ReportContentSkeleton />}>
            <ReportByVenderosAdmin startDate={startDate} endDate={endDate} />
        </Suspense>
    );
}
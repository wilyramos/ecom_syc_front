
import { Suspense } from 'react';
import { ReportContentSkeleton } from "@/components/skeletons/admin-page-skeleton";
import SalesReportProductAdmin from '@/components/admin/reports/SalesReportProductAdmin';


type SalesReportsPageProps = {
    searchParams: Promise<{
        startDate?: string;
        endDate?: string;
    }>;
};

export default async function ProductsReportsSalesPage({searchParams}: SalesReportsPageProps) {

    const { startDate, endDate } = await searchParams;
    return (
        <div className="">
            {/* Resumen de métricas */}
            <Suspense fallback={<ReportContentSkeleton />}>
                <SalesReportProductAdmin
                    startDate={startDate}
                    endDate={endDate}
                />
            </Suspense>
        </div>
    )
}

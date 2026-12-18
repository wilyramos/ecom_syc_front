import SalesReportsCards from '@/components/admin/reports/SalesReportsCards'
import GeneralView from '@/components/admin/reports/GeneralView'
import { Suspense } from 'react'
import { ReportContentSkeleton } from "@/components/skeletons/admin-page-skeleton";

export default function ReportsAdminPage() {


    return (
        <>
            <div className="grid grid-cols-1 gap-6">

                <Suspense fallback={<ReportContentSkeleton />}>
                    <SalesReportsCards />
                </Suspense>
                <Suspense fallback={<ReportContentSkeleton />}>
                    <GeneralView />
                </Suspense>
                {/*<BestSellingProducts />      Productos más vendidos 
                <LowStockProducts />         Stock crítico 
                <SalesByChannel />           POS vs Online 
                <CustomerReports />          Clientes frecuentes y nuevos 
                <RevenueByPaymentMethod />   Pagos por tipo 
                <ReturnsAndCancellations />  Devoluciones y fallos */}
            </div>
        </>
    )
}

import { getMetricsSales, getSummarySales } from "@/src/services/sales";
import ChartsSales from "./ChartsSales";
import renderSummaryItem from "./renderSummaryItem";
import { DollarSign, Package, ShoppingCart, TrendingUp } from "lucide-react";



interface SalesReportsResultsAdminProps {
    startDate?: string;
    endDate?: string;
}

export default async function SalesReportsResultsAdmin({ startDate, endDate }: SalesReportsResultsAdminProps) {

    const salesSummary = await getSummarySales({
        fechaInicio: startDate,
        fechaFin: endDate,
    });

    const data = await getMetricsSales({
        fechaInicio: startDate,
        fechaFin: endDate,
    });

    // 

    return (
        <>
            <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {renderSummaryItem("Suma de ventas", salesSummary?.totalSales || 0, <DollarSign />)}
                    {renderSummaryItem("Numero de ventas", salesSummary?.numberSales || 0, <Package />)}
                    {renderSummaryItem("Margen", salesSummary?.margin || 0, <TrendingUp />)}
                    {renderSummaryItem("Total unidades", salesSummary?.totalUnitsSold || 0, <ShoppingCart />)}

                </div>

            </div>

            { data ? <ChartsSales data={data} /> : <p>No hay datos disponibles para mostrar.</p>}
        </>
    )
}

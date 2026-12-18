import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import ReportsTabs from "@/components/admin/reports/ReportsTabs";

export default function ReportsLayout({ children }: { children: React.ReactNode }) {
    return (
        <AdminPageWrapper title="Reportes" description="Ventas, productos, vendedores y pedidos." showBackButton={false}>
            <div className="flex flex-col gap-6">
                <ReportsTabs />
                {children}
            </div>
        </AdminPageWrapper>
    );
}

import DateRangeDropdown from "@/components/admin/reports/FiltersReportsSales";

export default function OrdersReportLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-end">
                <DateRangeDropdown />
            </div>
            {children}
        </div>
    );
}

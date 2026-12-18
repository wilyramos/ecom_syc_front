import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import MaintenanceNotice from "@/components/maintenceNotice";

export default function RolesPage() {
    return (
        <AdminPageWrapper title="Roles y permisos" breadcrumbItems={[{ label: "Usuarios", href: "/admin/users" }]} breadcrumbCurrent="Roles">
            <MaintenanceNotice showHomeButton={false} />
        </AdminPageWrapper>
    );
}

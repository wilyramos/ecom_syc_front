import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import ChangePasswordForm from "@/components/auth/ChangePasswordForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ChangePasswordPage() {
    return (
        <AdminPageWrapper
            title="Cambiar contraseña"
            breadcrumbItems={[{ label: "Mi perfil", href: "/admin/profile" }]}
            breadcrumbCurrent="Contraseña"
        >
            <div className="mx-auto w-full max-w-3xl">
                <Card>
                    <CardHeader>
                        <CardTitle>Nueva contraseña</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ChangePasswordForm />
                    </CardContent>
                </Card>
            </div>
        </AdminPageWrapper>
    );
}

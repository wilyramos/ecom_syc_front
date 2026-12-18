import Link from "next/link";
import { getCurrentUser } from "@/src/auth/currentUser";
import ProfileForm from "@/components/profile/ProfileForm";
import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export default async function AdminProfilePage() {
    const user = await getCurrentUser();

    if (!user) {
        return (
            <AdminPageWrapper title="Mi perfil" showBackButton={false}>
                <Empty>
                    <EmptyHeader>
                        <EmptyTitle>No se ha encontrado el usuario</EmptyTitle>
                        <EmptyDescription>Vuelve a iniciar sesión para ver tu perfil.</EmptyDescription>
                    </EmptyHeader>
                </Empty>
            </AdminPageWrapper>
        );
    }

    return (
        <AdminPageWrapper
            title="Mi perfil"
            description={`Datos de la cuenta de ${user.nombre ?? "administrador"}.`}
            showBackButton={false}
            actions={
                <Button asChild variant="outline">
                    <Link href="/admin/profile/change-password">Cambiar contraseña</Link>
                </Button>
            }
        >
            <div className="mx-auto w-full max-w-3xl">
                <Card>
                    <CardHeader>
                        <CardTitle>Datos personales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ProfileForm user={user} />
                    </CardContent>
                </Card>
            </div>
        </AdminPageWrapper>
    );
}

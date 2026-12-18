import ChangePasswordForm from "@/components/auth/ChangePasswordForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PasswordProfilePage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Cambiar contraseña</CardTitle>
            </CardHeader>
            <CardContent>
                <ChangePasswordForm />
            </CardContent>
        </Card>
    );
}

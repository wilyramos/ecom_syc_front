"use server";

import getToken from "@/src/auth/token";

export type ChangePasswordState = {
    errors: string[];
    success: string;
};

export async function changePasswordAction(
    _prevState: ChangePasswordState,
    formData: FormData
): Promise<ChangePasswordState> {
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (!currentPassword) return { errors: ["Ingresa tu contraseña actual"], success: "" };
    if (newPassword.length < 6) return { errors: ["La nueva contraseña debe tener al menos 6 caracteres"], success: "" };
    if (newPassword !== confirmPassword) return { errors: ["Las contraseñas no coinciden"], success: "" };
    if (newPassword === currentPassword) return { errors: ["La nueva contraseña debe ser distinta a la actual"], success: "" };

    const token = await getToken();
    if (!token) return { errors: ["Tu sesión expiró. Vuelve a iniciar sesión."], success: "" };

    try {
        const res = await fetch(`${process.env.API_URL}/auth/change-password`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ currentPassword, newPassword }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
            const message = data?.message ?? "No se pudo cambiar la contraseña";
            const details = Array.isArray(data?.errors) ? data.errors.map((e: { msg: string }) => e.msg) : [];
            return { errors: details.length ? details : [message], success: "" };
        }

        return { errors: [], success: data?.message ?? "Contraseña actualizada correctamente" };
    } catch {
        return { errors: ["No se pudo conectar con el servidor"], success: "" };
    }
}

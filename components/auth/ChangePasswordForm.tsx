"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { changePasswordAction, type ChangePasswordState } from "@/actions/auth/change-password-action";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const initialState: ChangePasswordState = { errors: [], success: "" };

/** Formulario de cambio de contraseña del usuario autenticado. Lo usan el panel admin y la tienda. */
export default function ChangePasswordForm() {
    const [state, formAction, isPending] = useActionState(changePasswordAction, initialState);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.errors.length > 0) state.errors.forEach((error) => toast.error(error));
        if (state.success) {
            toast.success(state.success);
            formRef.current?.reset();
        }
    }, [state]);

    return (
        <form ref={formRef} action={formAction} className="max-w-md">
            <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="currentPassword">Contraseña actual</FieldLabel>
                    <Input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required disabled={isPending} />
                </Field>

                <Field>
                    <FieldLabel htmlFor="newPassword">Nueva contraseña</FieldLabel>
                    <Input id="newPassword" name="newPassword" type="password" autoComplete="new-password" minLength={6} required disabled={isPending} />
                </Field>

                <Field>
                    <FieldLabel htmlFor="confirmPassword">Confirmar nueva contraseña</FieldLabel>
                    <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={6} required disabled={isPending} />
                    {state.errors.length > 0 && <FieldError>{state.errors[0]}</FieldError>}
                </Field>

                <div className="flex justify-end">
                    <Button type="submit" disabled={isPending}>
                        {isPending ? "Guardando…" : "Actualizar contraseña"}
                    </Button>
                </div>
            </FieldGroup>
        </form>
    );
}

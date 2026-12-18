"use client";

import { Label } from "@/components/ui/label";
import { useEffect } from "react"
import { useActionState } from "react"
import { toast } from "sonner"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

import { createAccountAction } from "@/actions/create-account-action"
import { Input } from "../ui/input"

interface SuccessResponse {
    message: string
    userId: string
    token: string
}

export default function RegisterForm() {
    const searchParams = useSearchParams()
    const redirectTo = searchParams.get("redirect") || "/profile"

    const [state, dispatch] = useActionState(createAccountAction, {
        errors: [],
        success: {} as SuccessResponse,
    })

    // const [isPending, startTransition] = useTransition()

    useEffect(() => {
        if (state.errors.length > 0) {
            state.errors.forEach((error) => toast.error(error))
        }
        if (state.success?.message) {
            toast.success(state.success.message)
        }
    }, [state])

    // const handleGoogleLoginSuccess = ({ credential }: CredentialResponse) => {
    //     if (!credential) return toast.error("Token de Google no recibido")

    //     startTransition(async () => {
    //         const result = await googleRegisterAction({ credential, redirectTo })
    //         if (result?.error) toast.error(result.error)
    //     })
    // }

    return (
        <div className="mt-4 space-y-4 text-[var(--color-text-secondary)] text-sm">
            
            {/* Google Login */}
            {/* <div className="flex justify-center">
                <GoogleLogin
                    onSuccess={handleGoogleLoginSuccess}
                    onError={() => toast.error("Error al registrarte con Google")}
                    size="large"
                    shape="circle"
                />
            </div> */}

          
            {/* Formulario */}
            <form action={dispatch}>
                
                {/* Email */}
                <Label htmlFor="email" className="text-sm">
                    Email
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        required
                        placeholder="tu@email.com"
                        className="mt-1"
                    />
                </Label>

                {/* Nombre */}
                <Label htmlFor="nombre" className="text-sm block mt-4">
                    Nombre
                </Label>
                <Input
                    id="nombre"
                    type="text"
                    name="nombre"
                    required
                    placeholder="Tu nombre"
                    className="mt-1"
                />

                {/* Password */}
                <Label htmlFor="password" className="text-sm block mt-4">
                    Contraseña
                </Label>
                <Input
                    id="password"
                    type="password"
                    name="password"
                    required
                    placeholder="********"
                    className="mt-1"
                />

                {/* Submit */}
                <input
                    type="submit"
                    value="Crear cuenta"
                    // disabled={state.isRunning}
                    className="w-full bg-[var(--color-bg-inverse)] hover:bg-[var(--color-action-primary-hover)] text-white font-semibold py-2 rounded transition-colors cursor-pointer mt-4"
                />

                <input type="hidden" name="redirect" value={redirectTo} />
            </form>

            {/* Link a login */}
            <nav className="text-xs text-[var(--color-text-secondary)] my-5 text-center">
                <p>
                    ¿Ya tienes una cuenta?{" "}
                    <Link
                        href={
                            searchParams.get("redirect")
                                ? `/auth/login?redirect=${searchParams.get("redirect")}`
                                : "/auth/login"
                        }
                        className="text-[var(--color-text-primary)] font-semibold hover:underline"
                    >
                        Inicia sesión
                    </Link>
                </p>
            </nav>
        </div>
    )
}

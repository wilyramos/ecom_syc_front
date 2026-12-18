"use client"

import { useActionState, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"

import { authenticateUserAction } from "@/actions/authenticate-user-action"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AuthState {
    errors: string[]
    success: string
}

export default function LoginForm() {
    const searchParams = useSearchParams()
    const redirectParam = searchParams.get("redirect")
    const redirectTo = redirectParam || "/profile"

    const [state, dispatch, isPending] = useActionState<AuthState, FormData>(
        authenticateUserAction,
        { errors: [], success: "" }
    )

    const [showPassword, setShowPassword] = useState(false)

    useEffect(() => {
        state.errors.forEach((error) => toast.error(error))
        if (state.success) toast.success(state.success)
    }, [state])

    const registerHref = redirectParam
        ? `/auth/registro?redirect=${encodeURIComponent(redirectParam)}`
        : "/auth/registro"

    return (
        <div className="space-y-6">
            <form noValidate action={dispatch} className="space-y-4">
                <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-medium text-[var(--color-text-primary)]">
                        Correo electrónico
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="tu@email.com"
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="text-sm font-medium text-[var(--color-text-primary)]">
                            Contraseña
                        </Label>
                        <Link
                            href="/auth/forgot-password"
                            className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline"
                        >
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="••••••••"
                            autoComplete="current-password"
                            className="pr-10"
                            required
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] hover:bg-transparent"
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </Button>
                    </div>
                </div>

                <input type="hidden" name="redirect" value={redirectTo} />

                <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                    {isPending ? "Iniciando sesión..." : "Iniciar sesión"}
                </Button>
            </form>

            <p className="text-center text-sm text-[var(--color-text-secondary)]">
                ¿No tienes cuenta?{" "}
                <Link
                    href={registerHref}
                    className="font-medium text-[var(--color-text-primary)] hover:underline"
                >
                    Regístrate
                </Link>
            </p>
        </div>
    )
}
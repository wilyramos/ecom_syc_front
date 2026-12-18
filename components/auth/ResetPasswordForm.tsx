"use client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useActionState } from "react"
import { resetPassword } from "@/actions/reset-password-action"
import { useEffect } from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter()

  const resetPasswordWithToken = resetPassword.bind(null, token)
  const [state, dispatch] = useActionState(resetPasswordWithToken, {
    errors: [],
    success: ""
  })

  useEffect(() => {
    if (state.errors.length > 0) {
      state.errors.forEach(error => toast.error(error))
    }
    if (state.success) {
      toast.success(state.success, {
        onDismiss: () => router.push('/auth/login'),
      })
    }
  }, [state, router])

  return (
    <div className="w-full max-w-md bg-[var(--color-bg-primary)] p-8 rounded-3xl shadow-md">
      <div className="text-center mb-6">
        <p className="text-[var(--color-text-secondary)] mt-2">Ingresa tu nueva contraseña</p>
      </div>

      <form className="space-y-6" noValidate action={dispatch}>
        <div className="flex flex-col gap-1">
          <Label htmlFor="password" className="font-medium text-sm text-[var(--color-text-secondary)]">
            Nueva contraseña
          </Label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="********"
            className="w-full border border-[var(--color-border-default)] p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="password_confirmation" className="font-medium text-sm text-[var(--color-text-secondary)]">
            Repetir contraseña
          </Label>
          <input
            id="password_confirmation"
            name="password_confirmation"
            type="password"
            placeholder="********"
            className="w-full border border-[var(--color-border-default)] p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">Guardar contraseña</Button>
      </form>
    </div>
  )
}

import type { Metadata } from 'next'
import LoginForm from '@/components/auth/LoginForm'

export const metadata: Metadata = {
    title: 'S&C Mobile - Iniciar Sesión',
    description: 'Inicia sesión en tu cuenta de S&C Mobile para acceder a tus pedidos, favoritos y más.',
    keywords: 'iniciar sesión, S&C Mobile, cuenta',
}

export default function PageLogin() {
    return (
        <div className="space-y-6">
            <div className="space-y-1 text-center">
                <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                    Iniciar sesión
                </h1>
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Ingresa tus datos para acceder a tu cuenta
                </p>
            </div>

            <LoginForm />
        </div>
    )
}
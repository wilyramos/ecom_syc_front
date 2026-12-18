import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/src/auth/currentUser'

export default async function AuthLayout({ children }: { children: ReactNode }) {
    const user = await getCurrentUser()
    if (user) redirect('/profile')

    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-sm">
                {children}
            </div>
        </main>
    )
}
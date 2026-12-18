'use client'

import { useEffect, useState } from 'react'
import ResetPasswordForm from './ResetPasswordForm'
import { useSearchParams } from 'next/navigation'
import { Spinner } from '@/components/ui/spinner'

export default function PasswordResetHandler() {
  const searchParams = useSearchParams()
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const tokenFromURL = searchParams.get('token')
    setToken(tokenFromURL)
    setIsLoading(false) // Ya cargó la info
  }, [searchParams])

  if (isLoading) {
    return (
      <div className="text-center text-white mt-10">
        <Spinner className="mx-auto size-8" aria-label="Cargando" />
      </div>
    )
  }

  if (!token) {
    return (
      <div className="text-center text-white mt-10">
        <p className="text-[var(--color-text-tertiary)]">No se proporcionó un token válido en la URL.</p>
      </div>
    )
  }

  return <ResetPasswordForm token={token} />
}

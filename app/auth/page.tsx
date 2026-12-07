import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'
import AuthForm from '@/app/components/auth/AuthForm'

export const metadata: Metadata = pageSeoMetadata.authPage

export default function AuthPage() {
  return (
    <>
      <AuthForm mode="login" />
    </>
  )
}

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export function BackToAboutLink({ label }: { label: string }) {
  return (
    <Link
      href="/about"
      className="mb-6 flex w-fit items-center gap-2 text-sm font-semibold text-[#075e4b] transition-colors hover:text-[#137c63] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087a61] tracking-normal"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  )
}

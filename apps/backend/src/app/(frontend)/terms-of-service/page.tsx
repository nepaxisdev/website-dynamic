import type { Metadata } from 'next'
import { LegalPage } from '@/frontend/components/LegalPage'

export const metadata: Metadata = { title: 'Terms of Service', alternates: { canonical: '/terms-of-service' } }

export default function TermsOfServicePage() {
  return <LegalPage slug="terms-of-service" title="Terms of Service" />
}

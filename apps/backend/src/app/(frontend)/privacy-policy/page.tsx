import type { Metadata } from 'next'
import { LegalPage } from '@/frontend/components/LegalPage'

export const metadata: Metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy-policy' } }

export default function PrivacyPolicyPage() {
  return <LegalPage slug="privacy-policy" title="Privacy Policy" />
}

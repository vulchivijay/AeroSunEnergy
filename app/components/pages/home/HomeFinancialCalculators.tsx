import { SolarEstimation } from '@/app/components/forms/SolarEstimation'

export function HomeFinancialCalculators({ contactLabel }: { contactLabel: string }) {
  return (
    <>
      <SolarEstimation
        showGstGuide={false}
        showProposalGenerator={false}
        leadCtaLabel={contactLabel}
      />
    </>
  )
}

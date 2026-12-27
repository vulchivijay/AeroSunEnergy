import { ElectricityBillAnalyzer } from '@/app/components/forms/ElectricityBillAnalyzer'
import { SolarEstimation } from '@/app/components/forms/SolarEstimation'
import { BankEMICalculator } from '../components/forms/BankEMICalculator'
import { TrustRibbon } from '@/app/components/ui/TrustRibbon'

export default function EstimationCalculatorPage() {
  return (
    <>
      <TrustRibbon headingLevel="h1" />
      <ElectricityBillAnalyzer />
      <div id="solar-savings-estimator" className="scroll-mt-24">
        <SolarEstimation />
      </div>
      <BankEMICalculator />
    </>
  )
}

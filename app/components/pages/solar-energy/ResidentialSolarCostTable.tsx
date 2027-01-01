const systemComparisonRows = [
  {
    feature: 'System capacity',
    systems: ['3 kW AC', '5 kW AC', '10 kW'],
  },
  {
    feature: 'PV array and panels',
    systems: [
      'Approximately 3.3 kWp DC; 6 × 550 W Waaree DCR TOPCon',
      'Approximately 5.5 kWp DC; 10 × 550 W DCR TOPCon, Waaree preferred',
      'Not specified in the current planning data',
    ],
  },
  {
    feature: 'Inverter',
    systems: [
      '3 kW single-phase on-grid',
      '5 kW on-grid',
      'Not specified in the current planning data',
    ],
  },
  {
    feature: 'Indicative roof area',
    systems: ['250–300 sq. ft.', '400–500 sq. ft.', '800–1,000 sq. ft.'],
  },
  {
    feature: 'Package options and indicative prices',
    systems: [
      'Smart: ₹1,80,000; Prime: ₹1,99,000; Signature: ₹2,10,000',
      'Smart: ₹2,89,000; Prime: ₹2,99,000; Signature: ₹3,15,000; Elevated: ₹3,35,000',
      'General system-cost range: ₹4–₹6 lakh; no package tiers specified',
    ],
  },
  {
    feature: 'Potential PM Surya Ghar subsidy',
    systems: [
      'Indicative up to ₹78,000; eligibility and approval required',
      'Indicative up to ₹78,000; eligibility and approval required',
      'Indicative up to ₹78,000; eligibility and approval required',
    ],
  },
  {
    feature: 'Battery',
    systems: ['Not included', 'Not included', 'Not specified'],
  },
]

export function ResidentialSolarCostTable() {
  return (
    <section
      aria-labelledby="residential-solar-comparison-title"
      className="border-y border-amber-200 bg-linear-to-br from-white to-[#fff8ed]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="max-w-3xl">
          <p className="inline-flex border border-amber-200 bg-white px-3 py-1 text-sm font-semibold uppercase leading-5 tracking-[0.18em] text-amber-900">
            Residential rooftop solar
          </p>
          <h2
            id="residential-solar-comparison-title"
            className="mt-3 text-2xl font-semibold leading-snug tracking-tight! text-slate-950 sm:text-3xl"
          >
            Compare 3 kW, 5 kW, and 10 kW systems
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Compare indicative system configurations, package prices, roof area, and subsidy
            guidance.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-amber-200 bg-white shadow-sm">
          <table
            aria-label="Comparison of 3 kW, 5 kW, and 10 kW residential rooftop solar systems"
            className="w-full min-w-[1000px] border-collapse text-left text-sm text-slate-700 [&_th]:border-b [&_th]:border-slate-200 [&_td]:border-b [&_td]:border-slate-200 [&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3"
          >
            <thead className="bg-amber-800 text-sm font-semibold uppercase leading-5 tracking-wide text-white">
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">3 kW</th>
                <th scope="col">5 kW</th>
                <th scope="col">10 kW</th>
              </tr>
            </thead>
            <tbody>
              {systemComparisonRows.map((row) => (
                <tr key={row.feature} className="odd:bg-white even:bg-amber-50/60">
                  <th scope="row" className="w-52 font-semibold text-slate-900">
                    {row.feature}
                  </th>
                  {row.systems.map((system, index) => (
                    <td key={`${row.feature}-${index}`} className="min-w-56">
                      {system}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm leading-5 text-slate-500">
          3 kW and 5 kW package prices are indicative. The 10 kW figures are general planning
          guidance only; package specifications and tiered prices are not defined. Roof-area and
          price estimates vary by site, equipment, and structure. Subsidy depends on current scheme
          eligibility and approval.
        </p>
      </div>
    </section>
  )
}

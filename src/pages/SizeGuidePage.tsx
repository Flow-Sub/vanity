import { BraSizeCalculator } from '../components/BraSizeCalculator';
import { BRA_SIZE_CHART, CHART_CUPS } from '../lib/braSizing';

export function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-9 sm:px-6 sm:py-14">
      <section aria-labelledby="size-guide-title" className="space-y-5">
        <div>
          <h1 id="size-guide-title" className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">Find your bra size</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Use a soft measuring tape and enter two measurements in inches. The calculator rounds each measurement to the nearest whole inch to match Vanity’s chart.
          </p>
        </div>
        <BraSizeCalculator />
      </section>

      <section aria-labelledby="bra-size-chart" className="space-y-3">
        <h2 id="bra-size-chart" className="text-3xl font-semibold text-ink">Vanity bra size chart</h2>
        <p className="text-sm leading-relaxed text-muted">
          Find your underbust range, then read across to your bust measurement. All measurements are in inches.
        </p>
        <div className="overflow-hidden rounded-xl border border-crimson/15 bg-white">
          <table aria-labelledby="bra-size-chart" className="w-full border-collapse text-center text-xs text-ink tabular-nums sm:text-sm">
            <thead className="bg-blush/70">
              <tr>
                <th rowSpan={2} scope="col" className="px-1 py-2.5 sm:px-3">Band</th>
                <th rowSpan={2} scope="col" className="px-1 py-2.5 sm:px-3">Underbust</th>
                <th colSpan={CHART_CUPS.length} scope="colgroup" className="px-1 py-2.5 sm:px-3">Bust by cup</th>
              </tr>
              <tr>
                {CHART_CUPS.map((cup) => <th key={cup} scope="col" className="px-1 pb-2.5 sm:px-3">{cup}</th>)}
              </tr>
            </thead>
            <tbody>
              {BRA_SIZE_CHART.map(({ band, underbustMin, underbustMax, bust }) => (
                <tr key={band} className="border-t border-crimson/10 even:bg-cream">
                  <th scope="row" className="px-1 py-3 font-semibold text-crimson sm:px-3">{band}</th>
                  <td className="whitespace-nowrap px-1 py-3 sm:px-3">{underbustMin}–{underbustMax}</td>
                  {bust.map((value) => <td key={value} className="px-1 py-3 sm:px-3">{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="fit-tips" className="space-y-3">
        <h2 id="fit-tips" className="text-3xl font-semibold text-ink">Fit tips</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          <li className="rounded-xl border border-crimson/15 bg-white p-4 text-sm leading-relaxed text-muted">
            <strong className="mb-1 block text-ink">Band riding up</strong>
            Try a smaller band and a larger cup, such as moving from 36B to 34C.
          </li>
          <li className="rounded-xl border border-crimson/15 bg-white p-4 text-sm leading-relaxed text-muted">
            <strong className="mb-1 block text-ink">Cups gaping</strong>
            Try one cup size smaller, with the same band.
          </li>
          <li className="rounded-xl border border-crimson/15 bg-white p-4 text-sm leading-relaxed text-muted">
            <strong className="mb-1 block text-ink">Cups spilling over</strong>
            Try one cup size larger, with the same band.
          </li>
        </ul>
      </section>
    </div>
  );
}

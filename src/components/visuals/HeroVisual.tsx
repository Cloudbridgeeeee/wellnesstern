import { Check, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business } from '../../config/business'
import { cn } from '../../lib/cn'
import { prefersReducedMotion } from '../../lib/motion'

/** Split "Material: TPE → body-safe silicone" into its parts. */
const rows = business.hero.labels.map((l) => {
  const [attr, rest = ''] = l.split(': ')
  const [from, to] = rest.split(' → ')
  return { attr: attr!, from: from ?? '', to: to ?? rest }
})

const unchanged = [
  { attr: 'Dimensions', value: '182 × 38 mm' },
  { attr: 'Weight', value: '146 g' },
]

/**
 * The hero product record: a v4 to v5 revision of one product, with each changed
 * attribute flipping in turn, completeness filling up and an approver signing off.
 */
export function HeroVisual({ className }: { className?: string }) {
  const [step, setStep] = useState(0)
  const total = rows.length
  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(total + 2)
      return
    }
    let n = 0
    let t = 0
    const tick = () => {
      n = n >= total + 4 ? 0 : n + 1
      setStep(n)
      t = window.setTimeout(tick, n === 0 ? 900 : n > total ? 1600 : 850)
    }
    t = window.setTimeout(tick, 1100)
    return () => window.clearTimeout(t)
  }, [total])

  const done = Math.min(step, total)
  const approved = step > total + 1
  const pct = Math.round(72 + (done / total) * 28)

  return (
    <div className={cn('relative', className)}>
      {/* Paper stack behind the card */}
      <div className="absolute inset-x-6 -bottom-3 top-6 rounded-card border bg-raised hairline" aria-hidden />
      <div className="absolute inset-x-3 -bottom-1.5 top-3 rounded-card border bg-surface/80 hairline" aria-hidden />

      <div className="panel relative overflow-hidden" data-cursor="Live preview">
        <div className="flex items-center justify-between gap-4 border-b px-5 py-4 hairline sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[0.7rem] text-faint">PIM-0412 · Personal massagers</p>
            <p className="mt-0.5 truncate text-[1.05rem] font-semibold tracking-tight text-ink">Wave massager</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs">
            <span className="rounded-full border px-2.5 py-1 text-faint hairline">v4</span>
            <span className="h-px w-4 bg-ink/20" />
            <span className="rounded-full bg-accent px-2.5 py-1 text-on-accent">v5</span>
          </div>
        </div>

        <div className="px-5 py-3 sm:px-6">
          <div className="grid grid-cols-[1fr_1.3fr] gap-3 py-2 text-[0.7rem] text-faint">
            <span>Attribute</span>
            <span>Value</span>
          </div>
          <ul className="text-sm">
            {rows.map((r, i) => {
              const on = i < done
              return (
                <li key={r.attr} className="relative grid grid-cols-[1fr_1.3fr] items-center gap-3 border-t py-2.5 hairline">
                  <span
                    className={cn('absolute -inset-x-3 inset-y-0.5 -z-0 rounded-lg bg-accent3/60 transition-[opacity,transform] duration-500', on ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0')}
                    aria-hidden
                  />
                  <span className="relative text-soft">{r.attr}</span>
                  <span className="relative flex min-w-0 items-center gap-2">
                    <span className={cn('truncate transition-all duration-500', on ? 'text-faint line-through decoration-accent2/70' : 'text-ink')}>{r.from}</span>
                    <span
                      className={cn('truncate font-medium text-ink transition-all duration-500', on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0')}
                    >
                      {r.to}
                    </span>
                  </span>
                </li>
              )
            })}
            {unchanged.map((r) => (
              <li key={r.attr} className="grid grid-cols-[1fr_1.3fr] gap-3 border-t py-2.5 hairline">
                <span className="text-soft">{r.attr}</span>
                <span className="text-ink">{r.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 border-t bg-canvas/60 px-5 py-4 hairline sm:grid-cols-[1fr_auto] sm:items-center sm:px-6">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-soft">Completeness</span>
              <span className="font-mono text-ink">{pct}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/8">
              <div className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-faint">
              <FileText className="h-3.5 w-3.5" /> {done} of {total} changes linked to the v5 spec sheet
            </p>
          </div>
          <div
            className={cn(
              'flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-all duration-500',
              approved ? 'border-good/30 bg-good/10 text-good' : 'border-dashed text-faint hairline',
            )}
          >
            <span className={cn('grid h-5 w-5 place-items-center rounded-full transition-colors duration-500', approved ? 'bg-good text-on-accent' : 'bg-ink/8')}>
              <Check className="h-3 w-3" />
            </span>
            {approved ? 'Approved by A. Nwosu' : 'Awaiting approval'}
          </div>
        </div>
      </div>

      {/* Floating channel note */}
      <div
        className={cn(
          'absolute -bottom-7 -left-4 hidden items-center gap-3 rounded-2xl border bg-surface px-4 py-3 shadow-[0_20px_40px_-24px_rgb(17_33_31/0.5)] transition-all duration-700 hairline sm:flex',
          approved ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        )}
        aria-hidden={!approved}
      >
        <span className="h-2 w-2 rounded-full bg-accent2" />
        <span className="text-xs text-soft">
          Sent to <span className="font-medium text-ink">3 channels</span>
        </span>
      </div>
    </div>
  )
}

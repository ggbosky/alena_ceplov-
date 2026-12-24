import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

const leaf = "M0 0C5-4 6-10 0-16C-6-10-5-4 0 0Z"

/** Snítka nad hlavním nadpisem. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="1.2" className={className}>
      <path d="M40 58V18M40 54C28 54 18 50 6 42M40 54C52 54 62 50 74 42" strokeLinecap="round" />
      <path d={leaf} transform="translate(40 18)" />
      {[28, 38, 48].map((y) => (
        <g key={y}>
          <path d={leaf} transform={`translate(40 ${y}) rotate(-48)`} />
          <path d={leaf} transform={`translate(40 ${y}) rotate(48)`} />
        </g>
      ))}
      {[
        [18, 49.5],
        [6, 42],
        [62, 49.5],
        [74, 42],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.6" />
      ))}
    </svg>
  )
}

export function Swirl({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      className={cn("h-5 w-16", className)}
    >
      <path d="M10 9C10 6 5 6 4 10C3 15 10 17 17 14C27 10 37 4 47 4C56 4 62 7 60 12C59 15 54 14 54 11" />
      <path d="M17 14C27 12 37 7 47 4" />
    </svg>
  )
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="font-serif text-4xl uppercase tracking-[0.1em] md:text-[2.75rem]">{children}</h2>
      <Swirl className="mt-4" />
    </div>
  )
}

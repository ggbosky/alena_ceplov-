import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function PillLink({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string
  children: ReactNode
  tone?: "dark" | "light"
  className?: string
}) {
  const light = tone === "light"
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4",
        light ? "bg-white text-foreground focus-visible:outline-white" : "bg-foreground text-background focus-visible:outline-foreground",
        className,
      )}
    >
      {children}
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-full",
          light ? "bg-foreground text-white" : "bg-background text-foreground",
        )}
      >
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </a>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/lib/site"
import { cn } from "@/lib/utils"
import { SocialLinks } from "./social-links"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState(navLinks[0].href)

  // Tečka v menu ukazuje sekci, která je právě uprostřed obrazovky.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`)
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )
    for (const { href } of navLinks) {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-[0_1px_12px_rgb(0_0_0/0.07)]"
      onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
    >
      <div className="mx-auto grid h-20 max-w-[90rem] grid-cols-[1fr_auto] items-center px-5 lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#uvod"
          onClick={() => setIsOpen(false)}
          className="font-serif text-[1.75rem] font-medium whitespace-nowrap italic"
        >
          Alena Ceplová
        </a>

        <nav aria-label="Hlavní" className="hidden gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={cn(
                "relative py-3 text-sm uppercase tracking-[0.12em] after:absolute after:bottom-0 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-foreground after:transition-opacity hover:after:opacity-100",
                active === link.href ? "after:opacity-100" : "after:opacity-0",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <SocialLinks className="-mr-3 hidden justify-end lg:flex" linkClassName="hover:bg-cream" />

        <button
          type="button"
          className="-mr-2.5 flex size-11 items-center justify-center lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobilni-menu"
          aria-label={isOpen ? "Zavřít menu" : "Otevřít menu"}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav
        id="mobilni-menu"
        aria-label="Mobilní"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-t border-border bg-white px-5 py-4 shadow-lg lg:hidden"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="block py-3 uppercase tracking-[0.12em]"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/lib/site"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
    >
      <div className={`mx-auto max-w-7xl rounded-2xl border border-white/60 px-6 py-2 backdrop-blur-xl ${isOpen ? "bg-white" : "bg-white/80"}`}>
        <div className="flex min-h-11 items-center justify-between">
          <a href="#uvod" className="font-serif text-xl" onClick={() => setIsOpen(false)}>
            Alena Ceplová
          </a>

          <nav aria-label="Hlavní" className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="py-3 text-sm underline-offset-8 hover:underline">
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="-mr-2.5 flex size-11 items-center justify-center md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobilni-menu"
            aria-label={isOpen ? "Zavřít menu" : "Otevřít menu"}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>

        <nav id="mobilni-menu" aria-label="Mobilní" hidden={!isOpen} className="border-t border-border py-3 md:hidden">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-3 text-lg">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

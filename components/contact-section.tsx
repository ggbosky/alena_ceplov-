import Image from "next/image"
import { contact } from "@/lib/site"
import { PillLink } from "./pill-link"

const socials = [
  { label: "Instagram", href: contact.instagram },
  { label: "Facebook", href: contact.facebook },
  { label: "LinkedIn", href: contact.linkedin },
]

export function ContactSection() {
  return (
    <footer id="kontakt" className="relative isolate overflow-hidden">
      <Image src="/svatby/nevestin-zavoj.jpg" alt="" fill sizes="(max-width: 48rem) 200vw, 100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/75 to-background/40" />

      <div className="mx-auto max-w-7xl px-6 pt-24 md:pt-36">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">Chystáte svatbu?</h2>
            <p className="mt-6 mb-9 max-w-[42ch] text-lg leading-relaxed">
              Napište mi datum a místo. Ozvu se vám a domluvíme se na zbytku.
            </p>
            <PillLink href={`mailto:${contact.email}?subject=${encodeURIComponent("Svatební focení")}`}>
              Napsat e-mail
            </PillLink>
          </div>

          <address className="space-y-1 not-italic">
            <a href={contact.phoneHref} className="block py-2 text-2xl underline-offset-8 hover:underline">
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="block py-2 text-lg underline-offset-8 hover:underline">
              {contact.email}
            </a>
            <ul className="flex flex-wrap gap-x-6 pt-4">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block py-2 underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none mt-16 -mb-[0.1em] text-center text-[21.5vw] leading-none font-bold tracking-tighter select-none md:mt-20"
      >
        CEPLOVÁ
      </div>
    </footer>
  )
}

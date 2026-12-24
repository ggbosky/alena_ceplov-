"use client"

import type { FormEvent } from "react"
import Image from "next/image"
import { contact } from "@/lib/site"

const field =
  "mt-2 w-full border border-[#8b8e83] bg-white px-4 py-3 text-base focus-visible:border-olive focus-visible:outline-2 focus-visible:outline-olive"

export function ContactSection() {
  // Web je statický a nemá server, poptávka se proto připraví v e-mailu návštěvníka.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const value = (name: string) => String(data.get(name) ?? "").trim()
    const rawDate = value("datum")
    const date = rawDate ? rawDate.split("-").reverse().map(Number).join(". ") : ""
    const lines = [
      date && `Datum svatby: ${date}`,
      value("misto") && `Místo: ${value("misto")}`,
      value("zprava") && `\r\n${value("zprava")}`,
      `\r\n${value("jmeno")}`,
    ].filter(Boolean)
    const subject = date ? `Svatební focení ${date}` : "Svatební focení"
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`
  }

  return (
    <section id="kontakt" className="relative isolate px-5 py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] overflow-hidden">
        <Image src="/svatby/nevestin-zavoj.jpg" alt="" fill sizes="(min-width: 40rem) 100vw, 250vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-b from-cream via-cream/30 to-background" />
      </div>

      <div className="mx-auto max-w-2xl overflow-hidden rounded-lg bg-white shadow-[0_8px_40px_rgb(0_0_0/0.1)]">
        <div className="relative bg-olive px-6 pt-14 pb-16 text-center text-white">
          <h2 className="font-serif text-4xl uppercase tracking-[0.1em] md:text-[2.75rem]">Chystáte svatbu?</h2>
          <p className="mx-auto mt-4 max-w-[38ch] leading-relaxed">
            Napište mi datum a místo. Ozvu se vám a domluvíme se na zbytku.
          </p>
          <svg
            aria-hidden
            viewBox="0 0 400 30"
            preserveAspectRatio="none"
            className="absolute inset-x-0 -bottom-px h-7 w-full fill-white"
          >
            <path d="M0 31V8H120C165 8 192 12 200 28C208 12 235 8 280 8H400V31Z" />
          </svg>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 px-6 pt-8 pb-12 sm:grid-cols-2 sm:px-12">
          <label className="sm:col-span-2">
            Vaše jméno
            <input name="jmeno" required autoComplete="name" className={field} />
          </label>
          <label>
            Datum svatby
            <input name="datum" type="date" className={field} />
          </label>
          <label>
            Místo
            <input name="misto" className={field} />
          </label>
          <label className="sm:col-span-2">
            Zpráva
            <textarea name="zprava" rows={4} className={field} />
          </label>
          <div className="text-center sm:col-span-2">
            <button
              type="submit"
              className="mt-2 bg-sage px-10 py-3.5 font-serif text-lg font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-olive hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
            >
              Připravit e-mail
            </button>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Otevře se váš e-mail s vyplněnou zprávou, stačí ji odeslat.
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

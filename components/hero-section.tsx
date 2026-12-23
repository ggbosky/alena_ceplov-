"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { PillLink } from "./pill-link"

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const scale = useTransform(scrollY, [0, 500], [1, 0.9])
  const borderRadius = useTransform(scrollY, [0, 400], [0, 48])
  const nameY = useTransform(scrollY, [0, 500], [0, 140])

  return (
    <section id="uvod" className="relative h-svh min-h-[36rem] text-white">
      <motion.div
        className="absolute inset-0 overflow-hidden bg-foreground"
        style={reduceMotion ? undefined : { scale, borderRadius }}
      >
        <Image
          src="/svatby/v-jezere.jpg"
          alt="Novomanželé se líbají po kolena v jezeře"
          fill
          priority
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          className="object-cover object-[41%_50%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 via-45% to-transparent to-75% lg:bg-linear-to-l lg:from-black/55 lg:via-black/10 lg:via-50% lg:to-100%" />

        <motion.span
          aria-hidden
          style={reduceMotion ? undefined : { y: nameY }}
          className="pointer-events-none absolute inset-x-0 bottom-[-0.1em] text-center text-[21.5vw] leading-none font-bold tracking-tighter select-none"
        >
          CEPLOVÁ
        </motion.span>

        <div className="absolute inset-x-6 bottom-[29vw] lg:inset-x-auto lg:right-[4vw] lg:bottom-[24vw] lg:w-[29vw]">
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] lg:text-[clamp(2.5rem,4.8vw,5.5rem)]">
            Svatební fotografka
          </h1>
          <p className="mt-4 mb-7 max-w-[34ch] leading-relaxed text-white/90 md:text-lg">
            Fotím v kostele, v lese, na sněhu i po kolena ve vodě.
          </p>
          <PillLink href="#svatby" tone="light">
            Prohlédnout svatby
          </PillLink>
        </div>
      </motion.div>
    </section>
  )
}

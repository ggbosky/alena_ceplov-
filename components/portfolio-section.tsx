"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { categories, photos, type Photo } from "@/lib/site"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./ornaments"

function Lightbox({
  photos,
  index,
  onChange,
}: {
  photos: Photo[]
  index: number | null
  onChange: (index: number | null) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const isOpen = index !== null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !isOpen) return
    dialog.showModal()
    document.documentElement.style.overflow = "hidden"
    return () => {
      dialog.close()
      document.documentElement.style.overflow = ""
    }
  }, [isOpen])

  const move = (step: number) => {
    if (index !== null) onChange((index + step + photos.length) % photos.length)
  }

  const photo = index === null ? null : photos[index]
  const control = "flex size-12 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"

  return (
    <dialog
      ref={ref}
      aria-label="Prohlížení fotek"
      onCancel={(e) => {
        e.preventDefault()
        onChange(null)
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1)
        if (e.key === "ArrowLeft") move(-1)
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-black/95 p-4 text-white backdrop:bg-black/80 md:p-6"
    >
      {photo && index !== null && (
        <div className="flex h-full flex-col gap-4">
          <div className="flex justify-end">
            <button type="button" className={control} aria-label="Zavřít" onClick={() => onChange(null)}>
              <X aria-hidden />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex items-center justify-center gap-6">
            <button type="button" className={control} aria-label="Předchozí fotka" onClick={() => move(-1)}>
              <ArrowLeft aria-hidden />
            </button>
            <p aria-live="polite" className="min-w-16 text-center text-sm tabular-nums">
              {index + 1} / {photos.length}
            </p>
            <button type="button" className={control} aria-label="Další fotka" onClick={() => move(1)}>
              <ArrowRight aria-hidden />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function PortfolioSection() {
  const [category, setCategory] = useState<(typeof categories)[number]["id"]>("vse")
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const visible = category === "vse" ? photos : photos.filter((photo) => photo.category === category)

  return (
    <section id="svatby" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading>Svatby</SectionHeading>

      <div role="group" aria-label="Filtr fotek" className="mt-8 mb-8 flex flex-wrap justify-center gap-x-8 md:gap-x-11">
        {categories.map((item) => {
          const active = item.id === category
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item.id)}
              className={cn(
                "relative min-h-12 text-sm uppercase tracking-wider after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-olive",
                active ? "font-medium" : "text-muted-foreground after:hidden hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`Zvětšit fotku: ${photo.alt}`}
            style={{ aspectRatio: photo.ratio }}
            className="group relative mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-cream focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-olive"
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 64rem) 45rem, (min-width: 40rem) 100vw, 180vw"
              style={{ objectPosition: photo.position }}
              className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <Lightbox photos={visible} index={openIndex} onChange={setOpenIndex} />
    </section>
  )
}

"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { gallery, strip, type Photo } from "@/lib/site"
import { cn } from "@/lib/utils"

const photos = [...gallery, ...strip]

const spans = {
  full: "md:col-span-12 md:aspect-[2/1]",
  wide: "md:col-span-7 md:aspect-auto md:h-[38vw] md:max-h-[32rem]",
  narrow: "md:col-span-5 md:aspect-auto md:h-[38vw] md:max-h-[32rem]",
  half: "md:col-span-6 md:aspect-[4/3]",
}

const sizes = {
  full: "(min-width: 80rem) 80rem, 100vw",
  wide: "(min-width: 80rem) 58rem, (min-width: 48rem) 70vw, 100vw",
  narrow: "(min-width: 80rem) 58rem, (min-width: 48rem) 70vw, 100vw",
  half: "(min-width: 80rem) 54rem, (min-width: 48rem) 67vw, 100vw",
}

function PhotoButton({
  photo,
  onOpen,
  className,
  imageSizes,
}: {
  photo: Photo
  onOpen: () => void
  className?: string
  imageSizes: string
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Zvětšit fotku: ${photo.alt}`}
      className={cn(
        "group relative block cursor-zoom-in overflow-hidden rounded-2xl bg-muted focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground",
        className,
      )}
    >
      <Image
        src={photo.src}
        alt=""
        fill
        sizes={imageSizes}
        style={{ objectPosition: photo.position }}
        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
      />
    </button>
  )
}

function Lightbox({ index, onChange }: { index: number | null; onChange: (index: number | null) => void }) {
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
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="svatby" className="overflow-hidden pb-24 md:pb-36">
      <div className="relative mx-auto max-w-7xl px-4">
        <h2 className="mb-10 font-serif text-5xl md:mb-14 md:text-7xl">Svatby</h2>

        <div className="grid gap-4 md:grid-cols-12">
          {gallery.map((photo, i) => (
            <PhotoButton
              key={photo.src}
              photo={photo}
              onOpen={() => setOpenIndex(i)}
              className={cn(photo.span === "full" ? "aspect-video" : "aspect-[4/3]", spans[photo.span ?? "full"])}
              imageSizes={sizes[photo.span ?? "full"]}
            />
          ))}
        </div>
      </div>

      <div
        role="group"
        aria-label="Další svatební fotky"
        className="mt-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-2 pb-6 xl:scroll-px-[calc((100vw-78rem)/2)] xl:px-[calc((100vw-78rem)/2)]"
      >
        {strip.map((photo, i) => (
          <PhotoButton
            key={photo.src}
            photo={photo}
            onOpen={() => setOpenIndex(gallery.length + i)}
            className="aspect-[4/5] w-[76vw] shrink-0 snap-start sm:w-[44vw] lg:w-[25rem]"
            imageSizes="(min-width: 64rem) 56rem, (min-width: 40rem) 98vw, 170vw"
          />
        ))}
      </div>

      <Lightbox index={openIndex} onChange={setOpenIndex} />
    </section>
  )
}

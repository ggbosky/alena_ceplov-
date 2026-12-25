import Image from "next/image"
import { Sprig } from "./ornaments"

export function HeroSection() {
  return (
    <section id="uvod" className="relative">
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-video lg:aspect-auto lg:h-[calc(100svh-5rem)] lg:min-h-[34rem]">
        <Image
          src="/svatby/v-mlze.jpg"
          alt="Novomanželé v objetí na břehu jezera zahaleném mlhou"
          fill
          priority
          sizes="(min-width: 64rem) max(100vw, 178vh), (min-width: 40rem) 100vw, 225vw"
          className="object-cover object-[60%_0%]"
        />
        <div className="absolute inset-0 hidden bg-linear-to-r from-black/55 to-transparent to-60% lg:block" />
        <svg
          aria-hidden
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-px h-[12%] w-full fill-background lg:h-[17%]"
        >
          <path d="M0 38C70 56 118 92 180 118C250 146 330 154 420 148C590 136 700 40 900 40C1090 40 1190 112 1440 112V151H0Z" />
        </svg>
      </div>

      <div className="flex flex-col items-center px-5 pt-6 text-center lg:absolute lg:inset-y-0 lg:left-[4vw] lg:w-[43vw] lg:justify-center lg:px-0 lg:pt-0 lg:pb-[12vh] lg:text-white">
        <Sprig className="w-20" />
        <h1 className="mt-6 font-serif text-6xl leading-none sm:text-7xl lg:text-[clamp(4rem,6.4vw,7.5rem)]">
          {/* Bez mezery by se „f“ a „k“ v tomto písmu dotýkaly. */}
          Svatební fotogra<span className="tracking-[0.07em]">f</span>ka
        </h1>
        <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-balance">
          Fotím v kostele, v lese, na sněhu i po kolena ve vodě.
        </p>
      </div>
    </section>
  )
}

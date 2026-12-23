import Image from "next/image"

export function AboutSection() {
  return (
    <section id="o-mne" className="px-4 py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#151515] text-white lg:aspect-video">
        <div className="relative aspect-[4/5] sm:aspect-video lg:absolute lg:inset-0">
          <Image
            src="/svatby/v-mlze.jpg"
            alt="Novomanželé v objetí na břehu jezera zahaleném mlhou"
            fill
            sizes="(min-width: 80rem) 80rem, (min-width: 40rem) 100vw, 142vw"
            className="object-cover object-[59%_50%]"
          />
          <div className="absolute inset-0 hidden bg-linear-to-r from-black/70 via-black/35 to-transparent lg:block" />
        </div>

        <div className="relative p-7 sm:p-10 lg:flex lg:h-full lg:w-[46%] lg:flex-col lg:justify-center lg:p-14">
          <h2 className="sr-only">O mně</h2>
          <blockquote>
            <p className="font-serif text-3xl leading-tight text-balance sm:text-4xl xl:text-5xl">
              Přála bych si umět zastavit čas.
            </p>
            <p className="mt-6 max-w-[46ch] leading-relaxed text-white/90 xl:text-lg">
              Uchopit okamžik v jeho ryzosti a zachytit příběh, který si může každý sám domyslet. Protože každý snímek
              života má svou cenu!
            </p>
          </blockquote>
          <p className="mt-6 max-w-[46ch] leading-relaxed text-white/90 xl:text-lg">
            Jsem Alena Ceplová. Kromě svateb fotím lidi, sport, koně a reportáže z cest.
          </p>
        </div>
      </div>
    </section>
  )
}

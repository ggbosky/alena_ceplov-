import Image from "next/image"
import { SectionHeading } from "./ornaments"

export function AboutSection() {
  return (
    <section id="o-mne" className="bg-cream">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[42rem]">
          <Image
            src="/svatby/v-jezere.jpg"
            alt="Novomanželé se líbají po kolena v jezeře"
            fill
            sizes="(min-width: 64rem) 75rem, 135vw"
            className="object-cover object-[42%_50%]"
          />
        </div>
        <div className="flex flex-col items-center justify-center px-6 py-20 text-center lg:px-16">
          <SectionHeading>O mně</SectionHeading>
          <blockquote className="mt-10 max-w-[30ch] font-serif text-[1.7rem] leading-snug text-pretty italic md:text-3xl md:leading-snug">
            „Přála bych si umět zastavit čas. Uchopit okamžik v jeho ryzosti a zachytit příběh, který si může každý sám
            domyslet. Protože každý snímek života má svou cenu!“
          </blockquote>
          <p className="mt-8 max-w-[42ch] leading-relaxed text-muted-foreground">
            Jsem Alena Ceplová. Kromě svateb fotím lidi, sport, koně a reportáže z cest.
          </p>
        </div>
      </div>
    </section>
  )
}

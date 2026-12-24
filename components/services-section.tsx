import { Church, Gem, HeartHandshake } from "lucide-react"
import { SectionHeading } from "./ornaments"

const services = [
  { Icon: Church, title: "Obřad", text: "Kostel, ulička, oltář a všechno, co se mezi nimi stihne odehrát." },
  { Icon: HeartHandshake, title: "Portréty", text: "Vy dva v parku, v lese nebo ve vodě. A když máte děti, tak i s nimi." },
  { Icon: Gem, title: "Detaily", text: "Prsteny, kytice, závoj. Třeba i tenisky pod svatebními šaty." },
]

export function ServicesSection() {
  return (
    <section id="co-fotim" className="mx-auto max-w-6xl px-5 pt-24 md:pt-28">
      <SectionHeading>Co na svatbě fotím</SectionHeading>
      <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
        {services.map(({ Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <Icon aria-hidden strokeWidth={1.1} className="size-16 text-olive" />
            <h3 className="mt-5 font-serif text-2xl uppercase tracking-[0.08em]">{title}</h3>
            <p className="mt-2 max-w-[30ch] leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

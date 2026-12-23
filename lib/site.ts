export const contact = {
  phone: "+420 605 908 035",
  phoneHref: "tel:+420605908035",
  email: "alena.ceplova@gmail.com",
  instagram: "https://www.instagram.com/alena.ceplova/",
  facebook: "https://www.facebook.com/AlenaCeplovaPhotography",
  linkedin: "https://www.linkedin.com/in/alena-ceplov%C3%A1-857a30406/",
}

export const navLinks = [
  { label: "O mně", href: "#o-mne" },
  { label: "Svatby", href: "#svatby" },
  { label: "Kontakt", href: "#kontakt" },
]

export type Photo = {
  src: string
  alt: string
  /** Výřez fotky v mřížce (CSS object-position). */
  position?: string
  /** Šířka v mřížce na větších displejích. */
  span?: "full" | "wide" | "narrow" | "half"
}

/** Hlavní mřížka. Řádky: full / wide+narrow / narrow+wide / full / half+half. */
export const gallery: Photo[] = [
  { src: "/svatby/saty-ve-vetru.jpg", alt: "Nevěsta s miminkem v náručí na louce, sukni jí nadouvá vítr", span: "full", position: "60% 50%" },
  { src: "/svatby/podzimni-zavoj.jpg", alt: "Novomanželé čelem k sobě v podzimním parku, závoj vlaje do stran", span: "wide", position: "20% 50%" },
  { src: "/svatby/prsteny.jpg", alt: "Novomanželé ukazují snubní prsteny na propletených malíčcích", span: "narrow", position: "45% 50%" },
  { src: "/svatby/v-kostele.jpg", alt: "Svatební obřad v barokním kostele, pohled uličkou k oltáři", span: "narrow", position: "50% 50%" },
  { src: "/svatby/rodina-v-lese.jpg", alt: "Nevěsta, ženich a jejich dítě pod závojem v lese", span: "wide", position: "50% 30%" },
  { src: "/svatby/koulovacka.jpg", alt: "Nevěsta a ženich se koulují v zasněženém sadu", span: "full", position: "45% 50%" },
  { src: "/svatby/tenisky.jpg", alt: "Nevěsta v teniskách, klobouku a slunečních brýlích na dřevěných schodech", span: "half", position: "55% 50%" },
  { src: "/svatby/v-parku.jpg", alt: "Nevěsta s kyticí růží, ženich stojí za ní v parku", span: "half", position: "50% 30%" },
]

/** Vodorovný pás pod mřížkou. */
export const strip: Photo[] = [
  { src: "/svatby/zimni-les.jpg", alt: "Novomanželé v objetí v zasněženém lese", position: "50% 50%" },
  { src: "/svatby/pod-zavojem.jpg", alt: "Usměvaví novomanželé drží závoj nad hlavou", position: "46% 50%" },
  { src: "/svatby/cervena-kytice.jpg", alt: "Nevěsta se dívá přes červenobílou kytici", position: "36% 50%" },
  { src: "/svatby/objeti.jpg", alt: "Ženich líbá nevěstu na tvář, ona drží kytici nevěstina závoje", position: "56% 50%" },
  { src: "/svatby/kytice.jpg", alt: "Detail svatební kytice s růžemi v rukou nevěsty", position: "52% 50%" },
]

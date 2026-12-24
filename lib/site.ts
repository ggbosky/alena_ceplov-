export const contact = {
  phone: "+420 605 908 035",
  phoneHref: "tel:+420605908035",
  email: "alena.ceplova@gmail.com",
  instagram: "https://www.instagram.com/alena.ceplova/",
  facebook: "https://www.facebook.com/AlenaCeplovaPhotography",
  linkedin: "https://www.linkedin.com/in/alena-ceplov%C3%A1-857a30406/",
}

export const navLinks = [
  { label: "Úvod", href: "#uvod" },
  { label: "Co fotím", href: "#co-fotim" },
  { label: "Svatby", href: "#svatby" },
  { label: "O mně", href: "#o-mne" },
  { label: "Kontakt", href: "#kontakt" },
]

export type Category = "dvojice" | "nevesty" | "detaily"

export const categories: { id: Category | "vse"; label: string }[] = [
  { id: "vse", label: "Vše" },
  { id: "dvojice", label: "Dvojice" },
  { id: "nevesty", label: "Nevěsty" },
  { id: "detaily", label: "Obřad a detaily" },
]

export type Photo = {
  src: string
  alt: string
  category: Category
  /** Poměr stran a výřez náhledu v galerii. Po kliknutí se ukáže celá fotka. */
  ratio: string
  position: string
}

export const photos: Photo[] = [
  { src: "/svatby/saty-ve-vetru.jpg", alt: "Nevěsta s miminkem v náručí na louce, sukni jí nadouvá vítr", category: "nevesty", ratio: "4/3", position: "64% 50%" },
  { src: "/svatby/cervena-kytice.jpg", alt: "Nevěsta se dívá přes červenobílou kytici", category: "nevesty", ratio: "3/4", position: "36% 50%" },
  { src: "/svatby/v-jezere.jpg", alt: "Novomanželé se líbají po kolena v jezeře", category: "dvojice", ratio: "4/3", position: "42% 50%" },
  { src: "/svatby/zimni-les.jpg", alt: "Novomanželé v objetí v zasněženém lese", category: "dvojice", ratio: "3/4", position: "50% 50%" },
  { src: "/svatby/tenisky.jpg", alt: "Nevěsta v teniskách, klobouku a slunečních brýlích na dřevěných schodech", category: "nevesty", ratio: "4/3", position: "55% 50%" },
  { src: "/svatby/podzimni-zavoj.jpg", alt: "Novomanželé čelem k sobě v podzimním parku, závoj vlaje do stran", category: "dvojice", ratio: "4/5", position: "22% 50%" },
  { src: "/svatby/v-kostele.jpg", alt: "Svatební obřad v barokním kostele, pohled uličkou k oltáři", category: "detaily", ratio: "3/4", position: "50% 50%" },
  { src: "/svatby/koulovacka.jpg", alt: "Nevěsta a ženich se koulují v zasněženém sadu", category: "dvojice", ratio: "16/9", position: "50% 50%" },
  { src: "/svatby/pod-zavojem.jpg", alt: "Usměvaví novomanželé drží závoj nad hlavou", category: "dvojice", ratio: "1/1", position: "46% 50%" },
  { src: "/svatby/prsteny.jpg", alt: "Novomanželé ukazují snubní prsteny na propletených malíčcích", category: "detaily", ratio: "4/3", position: "45% 50%" },
  { src: "/svatby/kytice.jpg", alt: "Detail svatební kytice s růžemi v rukou nevěsty", category: "detaily", ratio: "3/4", position: "52% 50%" },
  { src: "/svatby/v-parku.jpg", alt: "Nevěsta s kyticí růží, ženich stojí za ní v parku", category: "dvojice", ratio: "1/1", position: "55% 50%" },
  { src: "/svatby/rodina-v-lese.jpg", alt: "Nevěsta, ženich a jejich dítě pod závojem v lese", category: "dvojice", ratio: "4/3", position: "50% 30%" },
  { src: "/svatby/v-mlze.jpg", alt: "Novomanželé v objetí na břehu jezera zahaleném mlhou", category: "dvojice", ratio: "4/3", position: "62% 50%" },
  { src: "/svatby/objeti.jpg", alt: "Ženich líbá nevěstu na tvář, ona drží bílou kytici", category: "dvojice", ratio: "1/1", position: "52% 50%" },
]

import { contact } from "@/lib/site"
import { SocialLinks } from "./social-links"

export function Footer() {
  return (
    <footer className="bg-olive-dark px-5 py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
        <p className="font-serif text-3xl font-medium italic">Alena Ceplová</p>
        <address className="not-italic">
          <a href={contact.phoneHref} className="block py-2 underline-offset-4 hover:underline">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="block py-2 underline-offset-4 hover:underline">
            {contact.email}
          </a>
        </address>
        <SocialLinks className="gap-2" linkClassName="bg-white/10 hover:bg-white/25" />
      </div>
    </footer>
  )
}

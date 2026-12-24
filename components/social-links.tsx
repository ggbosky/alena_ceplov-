import { Facebook, Instagram, Linkedin } from "lucide-react"
import { contact } from "@/lib/site"
import { cn } from "@/lib/utils"

const socials = [
  { label: "Facebook", href: contact.facebook, Icon: Facebook },
  { label: "Instagram", href: contact.instagram, Icon: Instagram },
  { label: "LinkedIn", href: contact.linkedin, Icon: Linkedin },
]

export function SocialLinks({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  return (
    <ul className={cn("flex", className)}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className={cn("flex size-11 items-center justify-center rounded-full", linkClassName)}
          >
            <Icon aria-hidden className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}

'use client'

import { Mail } from 'lucide-react'
import { FaWhatsapp, FaFacebookF, FaInstagram } from 'react-icons/fa6'

const socials = [
  {
    icon: FaFacebookF,
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61591872807568',
  },
  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/8801745542553' },
  {
  icon: FaInstagram,
  label: 'Instagram',
  href: 'https://www.instagram.com/m_4munt7ir/',
},
  { icon: Mail, label: 'Email', href: 'mailto:mushfiqmuntasir779@gmail.com' },
]

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          Mushfiq<span className="text-primary">.</span>
        </a>

        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          &copy; 2026 Mushfiq Muntasir. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

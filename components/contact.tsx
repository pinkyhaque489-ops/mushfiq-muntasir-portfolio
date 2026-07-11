'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Check } from 'lucide-react'
import { FaWhatsapp, FaFacebookF, FaLinkedinIn } from 'react-icons/fa6'
import { Reveal } from './reveal'

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@mushfiqmuntasir.com',
    href: 'mailto:hello@mushfiqmuntasir.com',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+1 (555) 010-2030',
    href: 'https://wa.me/15550102030',
  },
  {
    icon: FaFacebookF,
    label: 'Facebook',
    value: '/mushfiqmuntasir',
    href: 'https://facebook.com',
  },
  {
    icon: FaLinkedinIn,
    label: 'LinkedIn',
    value: '/in/mushfiqmuntasir',
    href: 'https://linkedin.com',
  },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Let&apos;s grow your business
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Have a project in mind? Send me a message and I&apos;ll get back to you within 24 hours.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal direction="right" className="lg:col-span-2">
            <div className="flex h-full flex-col gap-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl glass p-5 transition-colors hover:border-primary/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <c.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-muted-foreground">{c.label}</div>
                    <div className="truncate font-medium">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="rounded-2xl glass p-6 sm:p-8">
              <div className="grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project and goals..."
                    className="w-full resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground red-glow"
                >
                  {sent ? (
                    <>
                      <Check size={18} />
                      Message Sent
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

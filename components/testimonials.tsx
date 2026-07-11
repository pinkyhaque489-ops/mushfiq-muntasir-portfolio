'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { Reveal } from './reveal'

type Testimonial = {
  quote: string
  name: string
  role: string
  image: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Mushfiq transformed our ad account. We saw a 4x return within the first two months and have never looked back.',
    name: 'Sarah Whitman',
    role: 'Founder, Bloom Cosmetics',
    image: '/client-1.png',
  },
  {
    quote:
      'The most data-driven marketer I have worked with. Every decision was backed by numbers and it showed in our growth.',
    name: 'David Karim',
    role: 'CEO, NorthPeak SaaS',
    image: '/client-2.png',
  },
  {
    quote:
      'Our lead quality and volume improved dramatically. Mushfiq is professional, responsive, and genuinely cares about results.',
    name: 'Mina Chen',
    role: 'Marketing Lead, Urban Living',
    image: '/client-3.png',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            What clients say
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} direction="up" delay={i * 0.1}>
              <motion.blockquote
                whileHover={{ y: -6 }}
                className="flex h-full flex-col rounded-2xl glass p-7 transition-colors hover:border-primary/40"
              >
                <Quote className="text-primary" size={28} />
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground text-pretty">
                  {t.quote}
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border border-border">
                    <Image
                      src={t.image || '/placeholder.svg'}
                      alt={`Photo of ${t.name}`}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display font-semibold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </footer>
              </motion.blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

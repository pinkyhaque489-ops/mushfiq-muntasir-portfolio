'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Reveal } from './reveal'

const stats = [
  { value: '50+', label: 'Projects' },
  { value: '20+', label: 'Happy Clients' },
  { value: '3+', label: 'Years Experience' },
  { value: '95%', label: 'Client Satisfaction' },
]

export function About() {
  return (
    <section id="about" className="relative px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal direction="right" className="flex justify-center md:justify-start">
          <div className="relative">
            <motion.div
              aria-hidden
              className="absolute inset-0 -m-4 rounded-full bg-primary/25 blur-3xl"
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-primary/40 red-glow sm:h-72 sm:w-72">
              <Image
                src="/profile.png"
                alt="Portrait of Mushfiq Muntasir"
                fill
                sizes="288px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
              About Me
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Turning ad spend into measurable growth
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground text-pretty">
              I am a passionate digital marketer focused on helping businesses increase sales,
              generate quality leads, and build strong online brands through effective digital
              marketing strategies.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} direction="up" delay={i * 0.1}>
                <div className="glass rounded-2xl p-5 transition-colors hover:border-primary/40">
                  <div className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

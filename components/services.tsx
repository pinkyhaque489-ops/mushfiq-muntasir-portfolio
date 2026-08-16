'use client'

import { motion } from 'framer-motion'
import { Search, TrendingUp, PenLine, Share2 } from 'lucide-react'
import { FaFacebookF } from 'react-icons/fa6'
import type { ComponentType } from 'react'
import { Reveal } from './reveal'

type Service = {
  icon: ComponentType<{ size?: number; className?: string }>
  title: string
  description: string
  price?: string
details?: string[]
}

const services: Service[] = [
  {
  icon: Share2,
  title: 'Social Media Marketing',
  description:
    'Creative-led strategies across platforms that build engaged communities and drive sales.',
},
  {
  icon: Share2,
  title: 'Facebook Growth Package',
  description:
    'Organic Facebook growth strategy to increase reach, engagement, and audience growth.',
  price: '৳700',
  details: [
    'Facebook page growth strategy',
    'Audience targeting',
    'Content growth guidance',
    'Engagement improvement',
    'Organic growth focused',
  ],
},
  {
    icon: FaFacebookF,
    title: 'Facebook Ads',
    description:
      'High-converting Meta ad campaigns engineered to maximize ROAS and scale profitably.',
  },
  {
    icon: TrendingUp,
    title: 'Google Ads',
    description: 'Search, display, and shopping campaigns that capture high-intent buyers.',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description:
      'Creative-led strategies across platforms that build engaged communities and drive sales.',
  },
  {
    icon: Search,
    title: 'SEO',
    description: 'Technical and content SEO that grows organic traffic and long-term visibility.',
  },
  {
    icon: PenLine,
    title: 'Content Strategy',
    description: 'Story-driven content funnels that nurture leads and convert audiences.',
  },
]

export function Services() {
  return (
    <section id="services" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            What I can do for your brand
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            A full stack of performance marketing services designed to grow revenue and build brand
            authority.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} direction="up" delay={(i % 3) * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group h-full rounded-2xl glass p-7 transition-colors hover:border-primary/40 hover:red-glow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{service.description}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

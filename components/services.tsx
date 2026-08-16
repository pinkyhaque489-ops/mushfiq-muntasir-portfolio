'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  TrendingUp,
  Share2,
  X,
  MessageCircle,
} from 'lucide-react'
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
      'Creative social media strategies that help brands build an engaged audience and increase visibility.',
  },
  {
    icon: TrendingUp,
    title: 'Facebook Growth Package',
    description:
      'Organic Facebook growth strategy to improve reach, engagement, and audience growth.',
    price: '৳700',
    details: [
      'Organic audience growth strategy',
      'Content and engagement guidance',
      'Profile/Page optimization',
      'Audience targeting strategy',
      'Growth plan based on your niche',
    ],
  },
  {
    icon: FaFacebookF,
    title: 'Facebook Ads',
    description:
      'High-converting Meta ad campaigns designed to reach the right audience and grow your business.',
  },
  {
    icon: TrendingUp,
    title: 'Google Ads',
    description:
      'Search and display campaigns designed to reach high-intent customers.',
  },
]

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  return (
    <>
      <section id="services" className="relative px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
              Services
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              What I can do for your brand
            </h2>

            <p className="mt-4 leading-relaxed text-muted-foreground">
              A full stack of performance marketing services designed to grow
              your business and build brand authority.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                direction="up"
                delay={i * 0.1}
              >
                <motion.button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex h-full w-full cursor-pointer flex-col rounded-2xl border border-border bg-background/40 p-7 text-left transition-all hover:border-primary/40 hover:shadow-[0_0_30px_rgba(255,0,30,0.12)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon size={22} />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  {service.price && (
                    <div className="mt-5 font-display text-lg font-bold text-primary">
                      Starting at {service.price}
                    </div>
                  )}

                  <span className="mt-auto pt-5 text-sm font-medium text-primary">
                    Click to view details →
                  </span>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details Popup */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-lg rounded-2xl border border-border bg-background p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedService(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition hover:bg-primary hover:text-white"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <selectedService.icon size={26} />
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold">
              {selectedService.title}
            </h3>

            {selectedService.price && (
              <p className="mt-2 text-2xl font-bold text-primary">
                {selectedService.price}
              </p>
            )}

            <p className="mt-4 leading-relaxed text-muted-foreground">
              {selectedService.description}
            </p>

            {selectedService.details && (
              <div className="mt-5 space-y-3">
                {selectedService.details.map((detail) => (
                  <div
                    key={detail}
                    className="flex items-start gap-3 text-sm"
                  >
                    <span className="mt-1 text-primary">✓</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            )}

            <a
              href="https://wa.me/8801745542553?text=Hi%20Mushfiq%2C%20I%20am%20interested%20in%20the%20Facebook%20Growth%20Package."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <MessageCircle size={19} />
              Order Now
            </a>
          </motion.div>
        </div>
      )}
    </>
  )
}

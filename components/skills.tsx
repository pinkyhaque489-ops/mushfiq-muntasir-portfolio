'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  TrendingUp,
  PenLine,
  Share2,
  X,
  MessageCircle,
} from 'lucide-react'
import { FaFacebookF, FaInstagram } from 'react-icons/fa6'
import type { ComponentType } from 'react'
import { Reveal } from './reveal'

type Service = {
  icon: ComponentType<{ size?: number; className?: string }>
  title: string
  description: string
  price: string
  details: string[]
}

const services: Service[] = [
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description:
      'Creative strategies designed to build your brand presence, engagement, and audience.',
    price: 'Custom',
    details: [
      'Social media strategy',
      'Content planning',
      'Audience engagement',
      'Brand growth strategy',
    ],
  },
  {
    icon: FaFacebookF,
    title: 'Facebook Growth Package',
    description:
      'Organic Facebook growth strategy to increase reach, engagement, and audience growth.',
    price: 'Starting at ৳700',
    details: [
      'Facebook page/profile growth strategy',
      'Organic audience targeting',
      'Engagement improvement',
      'Content growth recommendations',
      'Monthly growth guidance',
    ],
  },
  {
    icon: FaInstagram,
    title: 'Instagram Growth',
    description:
      'Organic Instagram growth strategies focused on reach, engagement, and building a real audience.',
    price: 'Starting at ৳700',
    details: [
      'Instagram growth strategy',
      'Content optimization',
      'Hashtag and audience research',
      'Engagement strategy',
      'Growth recommendations',
    ],
  },
  {
    icon: FaFacebookF,
    title: 'Facebook Ads',
    description:
      'High-converting Meta ad campaigns designed to reach the right audience and generate results.',
    price: 'Custom',
    details: [
      'Campaign setup',
      'Audience targeting',
      'Ad creative guidance',
      'Campaign optimization',
      'Performance tracking',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Google Ads',
    description:
      'Search and display campaigns designed to reach people actively looking for your products or services.',
    price: 'Custom',
    details: [
      'Google Ads campaign setup',
      'Keyword research',
      'Audience targeting',
      'Ad optimization',
      'Performance monitoring',
    ],
  },
  {
    icon: PenLine,
    title: 'Content Strategy',
    description:
      'Content ideas and strategies that help your brand stay consistent and connect with your audience.',
    price: 'Custom',
    details: [
      'Content ideas',
      'Content calendar',
      'Caption strategy',
      'Brand positioning',
      'Audience-focused content planning',
    ],
  },
]

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const openWhatsApp = () => {
    const message = selectedService
      ? `Hello Mushfiq, I am interested in your ${selectedService.title}. Please send me the details.`
      : 'Hello Mushfiq, I am interested in your services.'

    const url = `https://wa.me/8801745542553?text=${encodeURIComponent(
      message
    )}`

    window.open(url, '_blank')
  }

  return (
    <>
      <section
        id="services"
        className="relative px-5 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
              Services
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              What I can do for your brand
            </h2>

            <p className="mt-4 leading-relaxed text-muted-foreground">
              Digital marketing services designed to improve your online
              presence, reach the right audience, and grow your brand.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                direction="up"
                delay={index * 0.08}
              >
                <motion.button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group w-full rounded-2xl border border-border bg-background/60 p-7 text-left transition-all duration-300 hover:border-primary/50 hover:bg-primary/[0.04] hover:shadow-[0_0_30px_rgba(255,0,40,0.08)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon size={22} />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">
                      {service.price}
                    </span>

                    <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-primary">
                      View Details →
                    </span>
                  </div>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border bg-background p-7 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-primary hover:text-primary-foreground"
            >
              <X size={18} />
            </button>

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <selectedService.icon size={25} />
            </div>

            <h3 className="mt-6 pr-10 font-display text-2xl font-bold">
              {selectedService.title}
            </h3>

            <p className="mt-3 leading-relaxed text-muted-foreground">
              {selectedService.description}
            </p>

            <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/[0.05] p-5">
              <p className="text-sm text-muted-foreground">Package price</p>
              <p className="mt-1 text-2xl font-bold text-primary">
                {selectedService.price}
              </p>
            </div>

            <div className="mt-7">
              <h4 className="font-display text-lg font-semibold">
                What's included
              </h4>

              <ul className="mt-4 space-y-3">
                {selectedService.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs text-primary">
                      ✓
                    </span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={openWhatsApp}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <MessageCircle size={19} />
              Contact on WhatsApp
            </button>

            <button
              type="button"
              onClick={() => setSelectedService(null)}
              className="mt-3 w-full rounded-xl border border-border px-5 py-3 text-sm font-medium text-muted-foreground transition hover:bg-muted"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </>
  )
}

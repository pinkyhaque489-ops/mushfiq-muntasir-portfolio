'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import { Reveal } from './reveal'

type Project = {
  title: string
  description: string
  image: string
  tags: string[]
}

const projects: Project[] = [
  {
    title: 'E-commerce Growth Campaign',
    description:
      'Scaled a DTC store to 4.8x ROAS with a full-funnel Meta and Google Ads strategy.',
    image: '/project-ecommerce.png',
    tags: ['Meta Ads', 'Google Ads'],
  },
  {
    title: 'Lead Generation Campaign',
    description:
      'Generated 1,200+ qualified B2B leads in 90 days at a 38% lower cost per lead.',
    image: '/project-leadgen.png',
    tags: ['Facebook Ads', 'Funnels'],
  },
  {
    title: 'Brand Awareness Campaign',
    description:
      'Grew an Instagram audience by 210% with a cohesive creative and content strategy.',
    image: '/project-brand.png',
    tags: ['Instagram', 'Content'],
  },
  {
    title: 'Local Business Marketing',
    description:
      'Drove a 3x increase in store visits for a local brand using geo-targeted campaigns.',
    image: '/project-local.png',
    tags: ['Local SEO', 'Geo Ads'],
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Portfolio
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Campaigns that delivered results
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            A selection of campaigns where strategy, creative, and data came together to drive real
            growth.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} direction="up" delay={(i % 2) * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group h-full overflow-hidden rounded-2xl glass transition-colors hover:border-primary/40 hover:red-glow"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{project.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
                    >
                      <FileText size={16} />
                      Case Study
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

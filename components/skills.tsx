'use client'

import { motion } from 'framer-motion'
import { Reveal } from './reveal'

const skills = [
  { name: 'Meta Ads', level: 95 },
  { name: 'Google Ads', level: 90 },
  { name: 'SEO', level: 85 },
  { name: 'Canva', level: 95 },
  { name: 'Photoshop', level: 80 },
  { name: 'Analytics', level: 90 },
]

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Skills
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Tools & expertise
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} direction="up" delay={(i % 2) * 0.1}>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium">{skill.name}</span>
                  <span className="font-display text-sm font-semibold text-primary">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    className="h-full rounded-full bg-primary red-glow"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

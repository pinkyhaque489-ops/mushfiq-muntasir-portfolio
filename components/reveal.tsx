'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const directions = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
  zoom: { x: 0, y: 0 },
}

type RevealProps = {
  children: ReactNode
  className?: string
  direction?: keyof typeof directions
  delay?: number
  once?: boolean
}

export function Reveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  once = true,
}: RevealProps) {
  const offset = directions[direction]
  const variants: Variants = {
    hidden: {
      opacity: 0,
      scale: direction === 'zoom' ? 0.9 : 1,
      ...offset,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

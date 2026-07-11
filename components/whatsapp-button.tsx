'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa6'

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/8801745542553"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg red-glow"
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping"
      />
      <FaWhatsapp size={26} className="relative" />
    </motion.a>
  )
}

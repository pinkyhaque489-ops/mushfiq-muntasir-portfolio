'use client'

import { useState } from 'react'
import { Mail, MessageCircle, Send } from 'lucide-react'
import { FaFacebookF } from 'react-icons/fa6'

export function Contact() {
  const [sending, setSending] = useState(false)

  return (
    <section id="contact" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Contact
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let's grow your business
          </h2>

          <p className="mt-4 leading-relaxed text-muted-foreground">
            Have a project in mind? Send me a message and I'll get back to you
            within 24 hours.
          </p>
        </div>

        {/* Contact Area */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">

          {/* Contact Info */}
          <div className="space-y-4">

            <a
              href="https://wa.me/8801745542553"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-background/40 p-5 transition hover:border-primary/40"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageCircle size={21} />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  WhatsApp
                </p>
                <p className="font-semibold">
                  +880 1745 542553
                </p>
              </div>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61591872807568"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-background/40 p-5 transition hover:border-primary/40"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FaFacebookF size={21} />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Facebook
                </p>
                <p className="font-semibold">
                  Mushfiq Muntasir
                </p>
              </div>
            </a>

            <a
              href="mailto:mushfiqmuntasir779@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-border bg-background/40 p-5 transition hover:border-primary/40"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail size={21} />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Email
                </p>
                <p className="font-semibold">
                  mushfiqmuntasir779@gmail.com
                </p>
              </div>
            </a>

          </div>

          {/* Message Form */}
          <form
            action="https://formsubmit.co/mushfiqmuntasir779@gmail.com"
            method="POST"
            onSubmit={() => setSending(true)}
            className="rounded-2xl border border-border bg-background/40 p-7"
          >

            {/* FormSubmit Settings */}
            <input
              type="hidden"
              name="_subject"
              value="New Message From Mushfiq Muntasir Website"
            />

            <input
              type="hidden"
              name="_captcha"
              value="false"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="hidden"
              name="_next"
              value="https://mushfiq-muntasir.vercel.app/#contact"
            />

            {/* Name */}
            <div>
              <label className="text-sm font-medium">
                Name
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            {/* Email */}
            <div className="mt-5">
              <label className="text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="you@company.com"
                className="mt-2 w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            {/* Message */}
            <div className="mt-5">
              <label className="text-sm font-medium">
                Message
              </label>

              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project and goals..."
                className="mt-2 w-full resize-none rounded-xl border border-border bg-transparent px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sending}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />

              {sending ? 'Sending...' : 'Send Message'}
            </button>

          </form>
        </div>
      </div>
    </section>
  )
}

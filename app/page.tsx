import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { Skills } from '@/components/skills'
import { Portfolio } from '@/components/portfolio'
import { Testimonials } from '@/components/testimonials'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { InstagramGrowth } from '@/components/instagram-growth'
import { MMAIChat } from '@/components/mm-ai-chat'

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <InstagramGrowth />
      <Skills />
      <Portfolio />
      <Testimonials />
      <Contact />
<Footer />
<MMAIChat />
</main>
  )
}

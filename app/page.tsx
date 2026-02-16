import { Header } from '@/app/components/layout/Header'
import { Footer } from '@/app/components/layout/Footer'
import { Hero } from '@/app/components/home/Hero'
import { Features } from '@/app/components/home/Features'
import { ContentCards } from '@/app/components/home/ContentCards'
import { CTA } from '@/app/components/home/CTA'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <ContentCards />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

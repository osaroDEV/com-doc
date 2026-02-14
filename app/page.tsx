import { Header } from '@/app/components/layout/Header'
import { Footer } from '@/app/components/layout/Footer'
import { CourseBrowser } from '@/app/components/course/CourseBrowser'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <CourseBrowser />
        </div>
      </main>
      <Footer />
    </div>
  )
}

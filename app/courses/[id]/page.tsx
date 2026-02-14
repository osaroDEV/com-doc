import { Header } from '@/app/components/layout/Header'
import { Footer } from '@/app/components/layout/Footer'
import { CourseDetails } from '@/app/components/course/CourseDetails'

export default function CoursePage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <CourseDetails courseId={params.id} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

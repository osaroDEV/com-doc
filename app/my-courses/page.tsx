'use client'

import { Header } from '@/app/components/layout/Header'
import { Footer } from '@/app/components/layout/Footer'
import { MyCourses } from '@/app/components/course/MyCourses'
import { ProtectedRoute } from '@/app/components/auth/ProtectedRoute'
import { useAuth } from '@/app/context/AuthContext'

export default function MyCoursesPage() {
  const { user } = useAuth()

  return (
    <ProtectedRoute>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-foreground">My Courses</h1>
              <p className="text-muted-foreground mt-2">Track your learning progress</p>
            </div>

            {user && <MyCourses user={user} />}
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  )
}

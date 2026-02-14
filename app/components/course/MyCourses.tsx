'use client'

import { useState, useEffect } from 'react'
import { Enrollment, User } from '@/app/lib/types'
import apiClient from '@/app/lib/api'
import { CourseSection } from './CourseSection'
import { Loader2 } from 'lucide-react'

interface MyCoursesProps {
  user: User
}

export function MyCourses({ user }: MyCoursesProps) {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Mock enrollments data
  const mockEnrollments: Enrollment[] = [
    {
      id: '1',
      userId: user.id,
      courseId: '1',
      course: {
        id: '1',
        title: 'Introduction to Anatomy',
        description: 'Learn the basics of human anatomy',
        category: { id: '1', name: 'Anatomy' },
        instructor: {
          id: 'inst1',
          email: 'doctor@example.com',
          firstName: 'Dr.',
          lastName: 'Smith',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        price: 99,
        level: 'beginner',
        duration: 20,
        studentsEnrolled: 245,
        rating: 4.8,
        reviews: 32,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      status: 'ongoing',
      enrolledAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      progress: 65,
    },
    {
      id: '2',
      userId: user.id,
      courseId: '2',
      course: {
        id: '2',
        title: 'Advanced Pharmacology',
        description: 'Master drug interactions and prescriptions',
        category: { id: '2', name: 'Pharmacology' },
        instructor: {
          id: 'inst2',
          email: 'pharma@example.com',
          firstName: 'Dr.',
          lastName: 'Johnson',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        price: 149,
        level: 'advanced',
        duration: 30,
        studentsEnrolled: 156,
        rating: 4.9,
        reviews: 45,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      status: 'upcoming',
      enrolledAt: new Date().toISOString(),
      progress: 0,
    },
    {
      id: '3',
      userId: user.id,
      courseId: '3',
      course: {
        id: '3',
        title: 'Clinical Diagnosis Techniques',
        description: 'Perfect your diagnostic skills',
        category: { id: '3', name: 'Clinical' },
        instructor: {
          id: 'inst3',
          email: 'clinical@example.com',
          firstName: 'Dr.',
          lastName: 'Williams',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        price: 129,
        level: 'intermediate',
        duration: 25,
        studentsEnrolled: 312,
        rating: 4.7,
        reviews: 58,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      status: 'completed',
      enrolledAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
      completedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      progress: 100,
    },
  ]

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setIsLoading(true)
        // Try to fetch from API, fallback to mock data
        try {
          const response = await apiClient.get('/enrollments/my-enrollments')
          setEnrollments(response.data)
        } catch {
          // Use mock data if API fails
          setEnrollments(mockEnrollments)
        }
      } catch (error) {
        console.error('Error fetching enrollments:', error)
        setEnrollments(mockEnrollments)
      } finally {
        setIsLoading(false)
      }
    }

    fetchEnrollments()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  if (enrollments.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">📚</div>
        <p className="text-foreground text-lg font-semibold mb-2">No courses yet</p>
        <p className="text-muted-foreground">Start learning by exploring our course catalog</p>
      </div>
    )
  }

  const upcomingCourses = enrollments.filter((e) => e.status === 'upcoming')
  const ongoingCourses = enrollments.filter((e) => e.status === 'ongoing')
  const completedCourses = enrollments.filter((e) => e.status === 'completed')

  return (
    <div className="space-y-12">
      <CourseSection
        title="Ongoing Courses"
        enrollments={ongoingCourses}
        icon="🎓"
      />
      <CourseSection
        title="Upcoming Courses"
        enrollments={upcomingCourses}
        icon="📅"
      />
      <CourseSection
        title="Completed Courses"
        enrollments={completedCourses}
        icon="✅"
      />

      {!upcomingCourses.length && !ongoingCourses.length && !completedCourses.length && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No enrollments found</p>
        </div>
      )}
    </div>
  )
}

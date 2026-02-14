'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Course, CourseDetails as CourseDetailsType } from '@/app/lib/types'
import { useAuth } from '@/app/context/AuthContext'
import apiClient from '@/app/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Users, Clock, AlertCircle, Loader2, CheckCircle } from 'lucide-react'

interface CourseDetailsProps {
  courseId: string
}

export function CourseDetails({ courseId }: CourseDetailsProps) {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [course, setCourse] = useState<CourseDetailsType | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isEnrolling, setIsEnrolling] = useState(false)
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Mock course details
  const mockCourseDetails: CourseDetailsType = {
    id: courseId,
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
    content: 'This comprehensive course covers the fundamentals of human anatomy, including skeletal, muscular, nervous, and organ systems.',
    lessons: [
      {
        id: 'l1',
        title: 'Introduction to Anatomy',
        description: 'Basic overview and course structure',
        duration: 15,
        order: 1,
      },
      {
        id: 'l2',
        title: 'Skeletal System',
        description: 'Understanding bones and joints',
        duration: 45,
        order: 2,
      },
      {
        id: 'l3',
        title: 'Muscular System',
        description: 'Muscle types and functions',
        duration: 50,
        order: 3,
      },
    ],
    requirements: ['Basic biology knowledge', 'High school science background'],
    outcomes: [
      'Understand human body systems',
      'Identify anatomical structures',
      'Apply anatomy knowledge clinically',
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true)
        setError(null)
        // Try to fetch from API, fallback to mock data
        try {
          const response = await apiClient.get(`/courses/${courseId}`)
          setCourse(response.data)
        } catch {
          // Use mock data if API fails
          setCourse(mockCourseDetails)
        }

        // Check if user is enrolled
        if (isAuthenticated && user) {
          try {
            const enrollmentResponse = await apiClient.get(`/enrollments/check/${courseId}`)
            setIsEnrolled(enrollmentResponse.data.enrolled)
          } catch {
            // Not enrolled
            setIsEnrolled(false)
          }
        }
      } catch (err) {
        console.error('Error fetching course:', err)
        setError('Failed to load course details')
        setCourse(mockCourseDetails)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourse()
  }, [courseId, isAuthenticated, user])

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }

    try {
      setIsEnrolling(true)
      setError(null)
      await apiClient.post('/enrollments', { courseId })
      setIsEnrolled(true)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to enroll in course')
    } finally {
      setIsEnrolling(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Course not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8">
        <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
          <div className="flex-1">
            <Badge className="mb-4">{course.level}</Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">{course.title}</h1>
            <p className="text-lg text-muted-foreground mb-4">{course.description}</p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{course.rating}</span>
                <span className="text-muted-foreground">({course.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="w-5 h-5" />
                {course.studentsEnrolled} students enrolled
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-5 h-5" />
                {course.duration} hours
              </div>
            </div>
          </div>

          <div className="w-full md:w-80 flex-shrink-0">
            <Card>
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-4">${course.price}</div>
                <Button
                  onClick={handleEnroll}
                  disabled={isEnrolling || isEnrolled}
                  className="w-full mb-3 bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="lg"
                >
                  {isEnrolling ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Enrolling...
                    </>
                  ) : isEnrolled ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Enrolled
                    </>
                  ) : (
                    'Enroll Now'
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle>About this course</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground leading-relaxed">{course.content}</p>
            </CardContent>
          </Card>

          {/* Learning Outcomes */}
          <Card>
            <CardHeader>
              <CardTitle>What you'll learn</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {course.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{outcome}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Lessons */}
          <Card>
            <CardHeader>
              <CardTitle>Course content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {course.lessons.map((lesson, idx) => (
                  <div
                    key={lesson.id}
                    className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="font-medium text-foreground">
                          {idx + 1}. {lesson.title}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{lesson.description}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                        <Clock className="w-4 h-4" />
                        {lesson.duration}m
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Instructor */}
          <Card>
            <CardHeader>
              <CardTitle>Instructor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  👨‍⚕️
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {course.instructor.firstName} {course.instructor.lastName}
                  </div>
                  <div className="text-xs text-muted-foreground">{course.category.name} Expert</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {course.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold">•</span>
                    {req}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Course Info */}
          <Card>
            <CardHeader>
              <CardTitle>Course info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-xs text-muted-foreground uppercase">Level</div>
                <div className="font-semibold text-foreground capitalize">{course.level}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase">Category</div>
                <div className="font-semibold text-foreground">{course.category.name}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase">Duration</div>
                <div className="font-semibold text-foreground">{course.duration} hours</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase">Students</div>
                <div className="font-semibold text-foreground">{course.studentsEnrolled}+</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

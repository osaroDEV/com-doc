// Auth Types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  profileImage?: string
  bio?: string
  createdAt: string
  updatedAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface SignupRequest {
  firstName: string
  lastName: string
  email: string
  password: string
  phone?: string
}

export interface AuthResponse {
  token: string
  user: User
}

// Course Types
export interface Category {
  id: string
  name: string
  description?: string
}

export interface Course {
  id: string
  title: string
  description: string
  category: Category
  instructor: User
  price: number
  level: 'beginner' | 'intermediate' | 'advanced'
  duration: number // in hours
  studentsEnrolled: number
  rating: number
  reviews: number
  thumbnail?: string
  createdAt: string
  updatedAt: string
}

export interface CourseDetails extends Course {
  content: string
  lessons: Lesson[]
  requirements: string[]
  outcomes: string[]
}

export interface Lesson {
  id: string
  title: string
  description: string
  videoUrl?: string
  duration: number
  order: number
}

// Enrollment Types
export type EnrollmentStatus = 'upcoming' | 'ongoing' | 'completed'

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  course: Course
  status: EnrollmentStatus
  enrolledAt: string
  completedAt?: string
  progress: number // 0-100
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  pages: number
}

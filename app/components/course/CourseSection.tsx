'use client'

import { Enrollment } from '@/app/lib/types'
import { EnrollmentCard } from './EnrollmentCard'
import { Card } from '@/components/ui/card'

interface CourseSectionProps {
  title: string
  enrollments: Enrollment[]
  icon: string
}

export function CourseSection({ title, enrollments, icon }: CourseSectionProps) {
  if (enrollments.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-2xl">{icon}</span>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        <span className="text-sm text-muted-foreground ml-auto">
          ({enrollments.length})
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrollments.map((enrollment) => (
          <EnrollmentCard key={enrollment.id} enrollment={enrollment} />
        ))}
      </div>
    </div>
  )
}

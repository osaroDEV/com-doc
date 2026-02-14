'use client'

import Link from 'next/link'
import { Course } from '@/app/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Users } from 'lucide-react'

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary/30">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">📚</div>
              </div>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="mb-2">
            <Badge variant="secondary" className="text-xs">
              {course.level}
            </Badge>
          </div>
          <h3 className="font-semibold text-foreground line-clamp-2 mb-2 text-sm">
            {course.title}
          </h3>
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
            {course.category.name}
          </p>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium">{course.rating}</span>
              <span className="text-xs text-muted-foreground">({course.reviews})</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="w-4 h-4" />
              {course.studentsEnrolled}
            </div>
            <span className="text-sm font-bold text-primary">${course.price}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

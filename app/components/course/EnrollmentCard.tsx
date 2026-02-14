'use client'

import Link from 'next/link'
import { Enrollment } from '@/app/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Clock, CheckCircle } from 'lucide-react'

interface EnrollmentCardProps {
  enrollment: Enrollment
}

export function EnrollmentCard({ enrollment }: EnrollmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'ongoing':
        return 'bg-blue-100 text-blue-800'
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Link href={`/courses/${enrollment.courseId}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
        <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-primary/30">
            <div className="text-center">
              <div className="text-4xl font-bold">📚</div>
            </div>
          </div>
        </div>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground line-clamp-2 text-sm">
              {enrollment.course.title}
            </h3>
            <Badge variant="secondary" className={`text-xs capitalize flex-shrink-0 ${getStatusColor(enrollment.status)}`}>
              {enrollment.status}
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-1">
            {enrollment.course.category.name}
          </p>

          {/* Progress Bar */}
          {enrollment.status !== 'upcoming' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold text-foreground">{enrollment.progress}%</span>
              </div>
              <Progress value={enrollment.progress} className="h-2" />
            </div>
          )}

          <div className="flex items-center gap-4 pt-2 border-t border-border">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-4 h-4" />
              {enrollment.course.duration}h
            </div>
            {enrollment.status === 'completed' && (
              <div className="flex items-center gap-1 text-xs text-green-600">
                <CheckCircle className="w-4 h-4" />
                Completed
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

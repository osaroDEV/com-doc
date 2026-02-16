'use client'

import { BookOpen, Users, Trophy, Clock, Target, Zap } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Comprehensive Content',
    description: 'Access all exam content you need in one place'
  },
  {
    icon: Users,
    title: 'Expert Instructors',
    description: 'Learn from experienced medical professionals'
  },
  {
    icon: Trophy,
    title: 'Proven Results',
    description: 'Join thousands of successful exam takers'
  },
  {
    icon: Clock,
    title: 'Flexible Learning',
    description: 'Study at your own pace, anytime, anywhere'
  },
  {
    icon: Target,
    title: 'Focused Preparation',
    description: 'Targeted materials for specific exam requirements'
  },
  {
    icon: Zap,
    title: 'Quick Progress',
    description: 'Accelerate your learning with smart resources'
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Complete Doctor?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to excel in your medical examination journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="p-8 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-lg transition-all duration-300 group">
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-400 transition-colors">
                  <Icon className="w-7 h-7 text-blue-900 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

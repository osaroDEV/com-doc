'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Stethoscope, Microscope, BookMarked } from 'lucide-react'

const cards = [
  {
    icon: Stethoscope,
    title: 'Clinical Examination Guides',
    description: 'Master practical clinical skills and examination techniques',
    topics: ['Physical Examination', 'Patient Communication', 'Diagnostic Skills']
  },
  {
    icon: Microscope,
    title: 'Laboratory & Pathology',
    description: 'Understanding lab tests and pathological findings',
    topics: ['Blood Work Interpretation', 'Microbiology Basics', 'Pathology Fundamentals']
  },
  {
    icon: BookMarked,
    title: 'Medical Knowledge',
    description: 'Comprehensive medical theory and evidence-based practice',
    topics: ['Disease Management', 'Pharmacology', 'Evidence-Based Medicine']
  },
]

export function ContentCards() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Learning Modules
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated modules covering all exam domains
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="bg-blue-900 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {card.description}
                </p>
                <div className="space-y-2 mb-6">
                  {card.topics.map((topic) => (
                    <div key={topic} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-blue-400 rounded-full mr-3" />
                      {topic}
                    </div>
                  ))}
                </div>
                <Link href="/auth/signup" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2 group">
                  Explore module <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Button 
            asChild
            size="lg"
            className="bg-blue-900 hover:bg-blue-800 text-white"
          >
            <Link href="/auth/signup" className="flex items-center gap-2">
              Browse all modules <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

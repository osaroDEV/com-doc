'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const benefits = [
  'Lifetime access to course materials',
  'Expert support and guidance',
  'Regular updates and new content',
  'Certificate upon completion',
]

export function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20 md:py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
        <div className="absolute -bottom-20 left-32 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Benefits */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Start Your Success Story Today
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Join thousands of medical professionals who have accelerated their careers with Complete Doctor.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
                  <span className="text-lg text-blue-50">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right side - Form CTA */}
          <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20">
            <h3 className="text-2xl font-bold mb-2">Ready to begin?</h3>
            <p className="text-blue-100 mb-8">
              Create your account and unlock premium exam preparation materials.
            </p>
            <div className="space-y-4">
              <Button 
                asChild
                size="lg"
                className="w-full bg-blue-400 hover:bg-blue-500 text-blue-900 font-semibold"
              >
                <Link href="/auth/signup" className="flex items-center justify-center gap-2">
                  Create Free Account <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <p className="text-center text-sm text-blue-100">
                Already have an account? <Link href="/auth/login" className="underline hover:text-white">Sign in</Link>
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 pt-20 border-t border-white border-opacity-10">
          {[
            { number: '10K+', label: 'Students Enrolled' },
            { number: '98%', label: 'Success Rate' },
            { number: '5★', label: 'Average Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
              <p className="text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

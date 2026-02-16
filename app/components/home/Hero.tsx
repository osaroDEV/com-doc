'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-20 md:py-32 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block bg-blue-400 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Your Trusted Medical Guide
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
              Your trusted guide for MRCGP, AKT, DCH, MFSLME & PLAB Examinations
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-xl leading-relaxed">
              Master medical exams with our comprehensive study resources, expert guidance, and proven learning strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild 
                size="lg"
                className="bg-blue-400 hover:bg-blue-500 text-blue-900 font-semibold"
              >
                <Link href="/auth/signup" className="flex items-center gap-2">
                  Get started <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-blue-400 text-white hover:bg-blue-700"
              >
                Learn more
              </Button>
            </div>
          </div>

          {/* Right - Placeholder for image */}
          <div className="hidden md:flex items-center justify-center">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-1 w-full aspect-square shadow-2xl">
              <div className="bg-blue-50 rounded-xl w-full h-full flex items-center justify-center">
                <svg className="w-1/2 h-1/2 text-blue-900 opacity-30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

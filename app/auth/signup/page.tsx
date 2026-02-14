import { Header } from '@/app/components/layout/Header'
import { Footer } from '@/app/components/layout/Footer'
import { SignupForm } from '@/app/components/auth/SignupForm'

export default function SignupPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <SignupForm />
      </main>
      <Footer />
    </div>
  )
}

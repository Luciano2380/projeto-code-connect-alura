import type { ReactNode } from 'react'

interface AuthLayoutProps {
  banner: ReactNode
  form: ReactNode
}

export function AuthLayout({ banner, form }: AuthLayoutProps) {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-cc-bg p-4">
      <div
        className="
          flex w-full max-w-4xl overflow-hidden
          rounded-2xl
          shadow-[0_25px_60px_rgba(0,0,0,0.6)]
          border border-cc-border
        "
        style={{ minHeight: '560px' }}
      >
        {/* Left panel — banner */}
        <div className="hidden md:block w-[45%] flex-shrink-0">
          {banner}
        </div>

        {/* Right panel — form */}
        <div className="flex-1 bg-cc-card">
          {form}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout

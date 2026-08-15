import type { ReactNode } from 'react'
import { Sidebar } from '../../organisms/Sidebar'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-svh w-full bg-cc-bg font-prompt">
      <div className="mx-auto flex w-full max-w-[1200px] items-start gap-8 px-4 py-10">
        <Sidebar />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  )
}

export default AppLayout

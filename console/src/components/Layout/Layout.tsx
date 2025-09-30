import { ReactNode } from 'react'
import TopHeader from './TopHeader'
import LeftNav from './LeftNav'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopHeader />
      <div className="flex flex-1 overflow-hidden">
        <LeftNav />
        <main className="flex-1 p-6 overflow-auto bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
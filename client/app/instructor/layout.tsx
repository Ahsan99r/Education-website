"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart, BookOpen, Layout, List, LogOut, PlusCircle, Settings } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"

const routes = [
  {
    href: "/instructor",
    label: "Dashboard",
    icon: Layout,
  },
  {
    href: "/instructor/courses",
    label: "Courses",
    icon: List,
  },
  {
    href: "/instructor/create",
    label: "Create Course",
    icon: PlusCircle,
  },
  {
    href: "/instructor/analytics",
    label: "Analytics",
    icon: BarChart,
  },
  {
    href: "/instructor/settings",
    label: "Settings",
    icon: Settings,
  },
]

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-white dark:bg-gray-800 md:flex">
        <div className="flex h-14 items-center border-b px-4 font-bold text-xl text-primary">
          Instructor Mode
        </div>
        <div className="p-4 border-b">
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                    {user?.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold truncate max-w-[120px]">{user?.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">{user?.role}</span>
                </div>
            </div>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="grid gap-1 px-2">
            {routes.map((route, index) => (
              <Link
                key={index}
                href={route.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                  pathname === route.href
                    ? "bg-gray-100 text-primary dark:bg-gray-700"
                    : "text-gray-500 dark:text-gray-400"
                )}
              >
                <route.icon className="h-4 w-4" />
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t p-4 space-y-2">
          <Button variant="outline" className="w-full justify-start gap-2" asChild>
            <Link href="/dashboard">
                <BookOpen className="h-4 w-4" />
                Student View
            </Link>
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => logout()}>
                <LogOut className="h-4 w-4" />
                Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-slate-50 dark:bg-slate-950">
        {/* Styled Coding Background */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.06] dark:opacity-[0.1]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5" />

        <div className="sticky top-0 z-20 flex h-14 items-center border-b bg-white/80 backdrop-blur-md px-6 shadow-sm dark:bg-gray-800/80 md:hidden">
            <span className="font-bold">Instructor Panel</span>
        </div>

        <div className="flex-1 overflow-y-auto relative z-10">
            <div className="p-6 md:p-8">
                {children}
            </div>
        </div>
      </main>
    </div>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, LayoutDashboard, LogOut, Settings, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"

const studentRoutes = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/my-courses",
    label: "My Courses",
    icon: BookOpen,
  },
  {
    href: "/dashboard/profile",
    label: "Profile",
    icon: User,
  },
  {
    href: "/dashboard/settings",
    label: "Settings",
    icon: Settings,
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  // Dynamic routes based on role
  const routes = user?.role === "INSTRUCTOR" 
    ? [
        { href: "/instructor", label: "Instructor Mode", icon: LayoutDashboard },
        ...studentRoutes
      ] 
    : studentRoutes;

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-white dark:bg-gray-800 md:flex">
        <div className="flex h-14 items-center border-b px-4 font-bold text-xl">
          LMS Platform
        </div>
        <div className="p-4 border-b">
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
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
        <div className="border-t p-4">
          <Button variant="outline" className="w-full justify-start gap-2 text-red-600 hover:text-red-700" onClick={() => logout()}>
                <LogOut className="h-4 w-4" />
                Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-slate-50 dark:bg-slate-950">
        {/* Styled Coding Background */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.07] dark:opacity-[0.1]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        {/* Gradient Overlay for "Coding Zone" depth */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
        
        <div className="sticky top-0 z-20 flex h-14 items-center border-b bg-white/80 backdrop-blur-md px-6 shadow-sm dark:bg-gray-800/80 md:hidden">
            <span className="font-bold">LMS Platform</span>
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

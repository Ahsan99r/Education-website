"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart, BookOpen, Layout, List, LogOut, Settings, Shield, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"

const routes = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: Layout,
  },
  {
    href: "/admin/users",
    label: "Users",
    icon: Users,
  },
  {
    href: "/admin/courses",
    label: "Courses",
    icon: BookOpen,
  },
  {
    href: "/admin/categories",
    label: "Categories",
    icon: List,
  },
  {
    href: "/admin/analytics",
    label: "Analytics",
    icon: BarChart,
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: Settings,
  },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { logout, user } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-white dark:bg-gray-800 md:flex">
        <div className="flex h-14 items-center border-b px-4 font-bold text-xl text-red-600">
          <Shield className="mr-2 h-6 w-6" />
          Admin Panel
        </div>
        <div className="p-4 border-b">
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">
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
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-red-600",
                  pathname === route.href
                    ? "bg-red-50 text-red-600 dark:bg-gray-700"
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
          <Button variant="outline" className="w-full justify-start gap-2" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-slate-50 dark:bg-slate-950">
        {/* Styled Coding Background */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-[0.08]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-red-500/5 via-transparent to-orange-500/5" />

        <div className="sticky top-0 z-20 flex h-14 items-center border-b bg-white/80 backdrop-blur-md px-6 shadow-sm dark:bg-gray-800/80 md:hidden">
            <span className="font-bold text-red-600">Admin Panel</span>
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

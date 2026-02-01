"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  // Hide navbar on auth pages or dashboard/admin/instructor pages if needed
  // However, usually we want it on public pages.
  // Dashboard/Admin/Instructor have their own sidebars.
  
  const isAuthPage = pathname.startsWith('/auth');
  const isPanelPage = pathname.startsWith('/admin') || pathname.startsWith('/instructor') || pathname.startsWith('/dashboard');

  if (isAuthPage || isPanelPage) {
    return null;
  }

  return (
    <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <Link className="flex items-center justify-center font-bold text-xl text-primary" href="/">
        <GraduationCap className="h-6 w-6 mr-2" />
        Acme EdTech
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/courses">
          Courses
        </Link>
        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">
          Pricing
        </Link>
        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/about">
          About
        </Link>
      </nav>
      <div className="ml-4 flex gap-2">
        {user ? (
          <>
            <Button variant="ghost" size="sm" asChild>
              <Link href={user.role === 'ADMIN' ? '/admin' : user.role === 'INSTRUCTOR' ? '/instructor' : '/dashboard'}>
                  Dashboard
              </Link>
            </Button>
            <Button size="sm" variant="outline" onClick={() => logout()}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/auth/login">Log In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}

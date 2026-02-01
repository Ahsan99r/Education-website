"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  DollarSign, 
  TrendingUp,
  Clock,
  Settings,
  ShieldCheck,
  LayoutGrid,
  ChevronRight,
  ArrowUpRight,
  PlusCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Stats {
  totalStudents: number;
  totalInstructors: number;
  totalCourses: number;
  totalRevenue: number;
  activeEnrollments: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalStudents: 1240,
    totalInstructors: 45,
    totalCourses: 28,
    totalRevenue: 24500,
    activeEnrollments: 856
  });

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                Admin Control Center
            </h1>
            <p className="text-muted-foreground flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> System is running smoothly. Last backup 2h ago.
            </p>
        </div>
        <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden sm:flex border-gray-200 dark:border-gray-800" asChild>
                <Link href="/admin/settings" className="gap-2">
                    <Settings className="h-4 w-4" /> Config
                </Link>
            </Button>
            <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" asChild>
                <Link href="/admin/courses" className="gap-2">
                    <PlusCircle className="h-4 w-4" /> Manage Content
                </Link>
            </Button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
            { label: "Total Revenue", value: `$${stats.totalRevenue.toLocaleString()}`, sub: "+15.2% YoY", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-500/10", border: "border-emerald-100 dark:border-emerald-900/20" },
            { label: "Total Students", value: stats.totalStudents.toLocaleString(), sub: "+124 new this week", icon: Users, color: "text-blue-600", bg: "bg-blue-500/10", border: "border-blue-100 dark:border-blue-900/20" },
            { label: "Active Courses", value: stats.totalCourses.toString(), sub: "4 pending approval", icon: BookOpen, color: "text-purple-600", bg: "bg-purple-500/10", border: "border-purple-100 dark:border-purple-900/20" },
            { label: "Completion Rate", value: "82.4%", sub: "+2.1% improvement", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-500/10", border: "border-orange-100 dark:border-orange-900/20" }
        ].map((stat, i) => (
            <Card key={i} className={`border ${stat.border} shadow-none hover:shadow-md transition-all duration-300 group`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</CardTitle>
                    <div className={`${stat.bg} p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.sub}</p>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Main Feed */}
        <Card className="lg:col-span-4 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b">
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Global Activity</CardTitle>
                    <CardDescription>Real-time updates across the platform.</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 animate-pulse border-none">Live</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {[
                { name: "Sarah Connor", action: "enrolled in", course: "Advanced TypeScript", time: "2m ago", price: "+$49.00" },
                { name: "John Doe", action: "completed", course: "Fullstack React", time: "15m ago", price: null },
                { name: "Instructor Mike", action: "published", course: "UI Design 101", time: "1h ago", price: null },
                { name: "Elena Gilbert", action: "requested refund", course: "Next.js Mastery", time: "3h ago", price: "-$99.00" },
                { name: "Marcus Aurelius", action: "enrolled in", course: "Ethical Hacking", time: "5h ago", price: "+$120.00" }
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-xs">
                    {activity.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-none truncate">
                        <span className="font-bold">{activity.name}</span> {activity.action} <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{activity.course}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {activity.time}
                    </p>
                  </div>
                  {activity.price && (
                    <div className={`text-sm font-bold ${activity.price.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                        {activity.price}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="bg-slate-50/50 dark:bg-slate-900/50 border-t p-3 justify-center">
             <Button variant="ghost" size="sm" className="text-xs gap-1">View Full Logs <ChevronRight className="h-3 w-3" /></Button>
          </CardFooter>
        </Card>

        {/* Action Panel */}
        <Card className="lg:col-span-3 border-none shadow-sm flex flex-col">
          <CardHeader>
            <CardTitle>Management Toolkit</CardTitle>
            <CardDescription>Frequent administrative tasks.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 flex-1">
            <Button variant="outline" className="h-14 justify-start gap-4 px-4 hover:border-primary hover:bg-primary/5 group" asChild>
                <Link href="/admin/users">
                    <div className="h-8 w-8 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                        <Users className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="text-sm font-bold">User Directory</span>
                        <span className="text-[10px] text-muted-foreground">Manage students & staff</span>
                    </div>
                    <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
            </Button>

            <Button variant="outline" className="h-14 justify-start gap-4 px-4 hover:border-primary hover:bg-primary/5 group" asChild>
                <Link href="/admin/courses">
                    <div className="h-8 w-8 rounded bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                        <BookOpen className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="text-sm font-bold">Course Library</span>
                        <span className="text-[10px] text-muted-foreground">Approve or edit content</span>
                    </div>
                    <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
            </Button>

            <Button variant="outline" className="h-14 justify-start gap-4 px-4 hover:border-primary hover:bg-primary/5 group">
                <div className="h-8 w-8 rounded bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                    <DollarSign className="h-4 w-4" />
                </div>
                <div className="flex flex-col items-start">
                    <span className="text-sm font-bold">Financials</span>
                    <span className="text-[10px] text-muted-foreground">Payouts & revenue splits</span>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>

            <Button variant="outline" className="h-14 justify-start gap-4 px-4 hover:border-primary hover:bg-primary/5 group">
                <div className="h-8 w-8 rounded bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600">
                    <LayoutGrid className="h-4 w-4" />
                </div>
                <div className="flex flex-col items-start">
                    <span className="text-sm font-bold">Categories</span>
                    <span className="text-[10px] text-muted-foreground">Organize subject areas</span>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>
          </CardContent>
          
          <div className="p-6 mt-auto">
            <div className="bg-slate-900 dark:bg-slate-800 rounded-xl p-4 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h4 className="font-bold text-sm mb-1">System Health</h4>
                    <p className="text-[10px] text-gray-400 mb-3">All nodes operational</p>
                    <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[98%]" />
                    </div>
                </div>
                <ShieldCheck className="absolute -right-2 -bottom-2 h-16 w-16 text-white opacity-5" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

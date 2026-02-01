"use client";

import { BarChart, DollarSign, Users, BookOpen, TrendingUp, Star, Plus, ArrowUpRight, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function InstructorDashboard() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Instructor Dashboard</h1>
            <p className="text-muted-foreground flex items-center gap-2">
                <GraduationCap className="h-4 w-4" /> Welcome back, ready to inspire your students today?
            </p>
         </div>
         <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20" asChild>
            <Link href="/instructor/create" className="gap-2">
                <Plus className="h-4 w-4" /> Create New Course
            </Link>
         </Button>
      </div>
      
      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
            { label: "Total Revenue", value: "$12,450", sub: "+20.1% from last month", icon: DollarSign, color: "bg-emerald-500", text: "text-emerald-600" },
            { label: "Total Students", value: "1,234", sub: "+180 new this month", icon: Users, color: "bg-blue-500", text: "text-blue-600" },
            { label: "Course Rating", value: "4.8/5", sub: "124 verified reviews", icon: Star, color: "bg-yellow-500", text: "text-yellow-600" },
            { label: "Active Courses", value: "12", sub: "2 recently published", icon: BookOpen, color: "bg-indigo-500", text: "text-indigo-600" }
        ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                    <div className={`${stat.color} bg-opacity-10 p-2 rounded-lg`}>
                        <stat.icon className={`h-4 w-4 ${stat.text}`} />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 text-emerald-500" /> {stat.sub}
                    </p>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Revenue Chart Area */}
        <Card className="lg:col-span-4 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Sales Analysis</CardTitle>
                <CardDescription>Visual overview of your monthly performance.</CardDescription>
            </div>
            <Badge variant="outline" className="font-normal">Yearly 2024</Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="h-[300px] w-full bg-slate-50 dark:bg-slate-900/50 rounded-xl flex items-end justify-between px-6 pb-6 gap-3 group/chart">
                {[35, 60, 45, 70, 50, 80, 65, 90, 75, 55, 85, 95].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div 
                            className="w-full bg-gradient-to-t from-indigo-500 to-indigo-400 rounded-t-md transition-all duration-500 ease-out relative group/bar hover:to-indigo-300 cursor-pointer" 
                            style={{ height: `${h * 2.5}px` }}
                        >
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-10">
                                ${h * 100}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
             <div className="flex justify-between mt-4 text-[10px] text-muted-foreground font-medium px-4">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                    <span key={m}>{m}</span>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-3 border-none shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Recent Enrollments</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs text-indigo-600 hover:text-indigo-700 p-0 h-auto">View All</Button>
            </div>
            <CardDescription>The latest students to join your learning community.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
                {[
                    { name: "Sarah Johnson", email: "sarah.j@example.com", price: "$49.99", initial: "SJ", color: "bg-emerald-500" },
                    { name: "Michael Chen", email: "m.chen@example.com", price: "$79.00", initial: "MC", color: "bg-blue-500" },
                    { name: "Elena Rodriguez", email: "elena.r@example.com", price: "$49.99", initial: "ER", color: "bg-purple-500" },
                    { name: "David Kim", email: "dkim@example.com", price: "$120.00", initial: "DK", color: "bg-orange-500" },
                    { name: "Emma Wilson", email: "emma.w@example.com", price: "$49.99", initial: "EW", color: "bg-indigo-500" }
                ].map((student, i) => (
                     <div key={i} className="flex items-center group cursor-pointer p-1 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                        <div className={`h-10 w-10 rounded-full ${student.color} flex items-center justify-center font-bold text-white text-xs shadow-sm`}>
                             {student.initial}
                        </div>
                        <div className="ml-4 space-y-0.5">
                            <p className="text-sm font-semibold group-hover:text-indigo-600 transition-colors">{student.name}</p>
                            <p className="text-[11px] text-muted-foreground">{student.email}</p>
                        </div>
                        <div className="ml-auto text-right">
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{student.price}</p>
                            <p className="text-[10px] text-emerald-600 font-medium">Completed</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions / Tips */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-indigo-600 text-white border-none overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <BookOpen className="h-32 w-32" />
            </div>
            <CardHeader>
                <CardTitle className="text-white text-xl">Grow your audience</CardTitle>
                <CardDescription className="text-indigo-100">Tips to improve your course visibility and sales.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2 text-sm text-indigo-50">
                    <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-white" /> Use high-quality thumbnail images
                    </li>
                    <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-white" /> Create a compelling course introduction video
                    </li>
                    <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-white" /> Regularly update your curriculum
                    </li>
                </ul>
                <Button variant="secondary" className="mt-6 w-full md:w-auto" asChild>
                    <Link href="/instructor/tips">Learn More <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </CardContent>
        </Card>

        <Card className="border-2 border-dashed border-gray-200 dark:border-gray-800 bg-transparent flex flex-col items-center justify-center p-8 text-center hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <div className="h-12 w-12 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center mb-4">
                <BarChart className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Detailed Analytics</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">Get deeper insights into student behavior, quiz results, and course completion rates.</p>
            <Button variant="outline" asChild>
                <Link href="/instructor/analytics">Go to Analytics</Link>
            </Button>
        </Card>
      </div>
    </div>
  );
}

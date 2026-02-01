"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { BookOpen, Trophy, PlayCircle, Clock, TrendingUp, Sparkles, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Enrollment {
  id: string;
  progress: number;
  course: {
    id: string;
    title: string;
    thumbnail: string | null;
    instructor: { name: string };
    _count: { modules: number };
  }
}

export default function DashboardPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/enroll/my`,
          { withCredentials: true }
        );
        if (response.data.success) {
          setEnrollments(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch enrollments", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  const avgProgress = enrollments.length > 0 
    ? Math.round(enrollments.reduce((acc, curr) => acc + curr.progress, 0) / enrollments.length) 
    : 0;

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome & Stats Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 p-8 md:p-10 text-white shadow-2xl shadow-indigo-200 dark:shadow-none">
        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8">
            <div className="space-y-4 max-w-xl">
                <Badge className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-md px-3 py-1">
                    <Sparkles className="h-3 w-3 mr-2" /> Student Dashboard
                </Badge>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight">Welcome back!</h1>
                <p className="text-indigo-100 text-lg leading-relaxed">
                    You've completed <span className="font-bold text-white">{avgProgress}%</span> of your learning goals this month. Keep up the great work!
                </p>
                <div className="flex gap-4 pt-2">
                    <Button variant="secondary" className="shadow-lg" asChild>
                        <Link href="/courses">Explore New <ChevronRight className="ml-1 h-4 w-4" /></Link>
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-center text-center">
                    <div className="text-3xl font-black mb-1">{enrollments.length}</div>
                    <div className="text-xs font-medium text-indigo-100 uppercase tracking-wider">Courses</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-center text-center">
                    <div className="text-3xl font-black mb-1">{enrollments.filter(e => e.progress === 100).length}</div>
                    <div className="text-xs font-medium text-indigo-100 uppercase tracking-wider">Completed</div>
                </div>
            </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-indigo-400/20 rounded-full blur-2xl" />
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Main Learning Content */}
        <div className="md:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Continue Learning</h2>
                <Button variant="ghost" size="sm" className="text-indigo-600 font-bold" asChild>
                    <Link href="/dashboard/my-courses">View All My Courses</Link>
                </Button>
            </div>
            
            {isLoading ? (
                <div className="grid gap-6 md:grid-cols-2">
                    {[1, 2].map(i => (
                        <div key={i} className="h-64 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
                    ))}
                </div>
            ) : enrollments.length === 0 ? (
                <Card className="border-2 border-dashed bg-muted/30 p-10 text-center rounded-2xl">
                    <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                        <BookOpen className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">No active courses</h3>
                    <p className="text-muted-foreground mb-6">Start your learning journey by enrolling in a course.</p>
                    <Button asChild><Link href="/courses">Browse Catalog</Link></Button>
                </Card>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {enrollments.slice(0, 4).map((enrollment) => (
                        <Card key={enrollment.id} className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 group rounded-2xl">
                            <div className="aspect-video relative overflow-hidden">
                                {enrollment.course.thumbnail ? (
                                    <img 
                                        src={enrollment.course.thumbnail} 
                                        alt={enrollment.course.title} 
                                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800">
                                        <BookOpen className="h-12 w-12 text-slate-300" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                    <Button size="icon" className="rounded-full h-12 w-12 bg-white text-indigo-600 hover:bg-white/90 scale-90 group-hover:scale-100 transition-transform" asChild>
                                        <Link href={`/courses/${enrollment.course.id}`}><PlayCircle className="h-6 w-6" /></Link>
                                    </Button>
                                </div>
                            </div>
                            <CardContent className="p-5 space-y-4">
                                <div className="space-y-1">
                                    <h3 className="font-bold text-lg line-clamp-1">{enrollment.course.title}</h3>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Calendar className="h-3 w-3" /> Updated recently
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-indigo-600">
                                        <span>Progress</span>
                                        <span>{Math.round(enrollment.progress)}%</span>
                                    </div>
                                    <Progress value={enrollment.progress} className="h-2 bg-indigo-50" />
                                </div>
                            </CardContent>
                            <CardFooter className="p-5 pt-0">
                                <Button className="w-full bg-slate-900 hover:bg-black text-white rounded-xl" size="sm" asChild>
                                    <Link href={`/courses/${enrollment.course.id}`}>Resume Course</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
            <Card className="border-none shadow-sm bg-emerald-50 dark:bg-emerald-950/20 rounded-2xl overflow-hidden relative">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                        <Trophy className="h-5 w-5" /> Achievments
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-white dark:bg-emerald-900/50 flex items-center justify-center text-2xl shadow-sm">
                            🥇
                        </div>
                        <div>
                            <p className="text-sm font-bold">Fast Learner</p>
                            <p className="text-xs text-emerald-600/70">Complete 3 modules in a day</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 opacity-40 grayscale">
                        <div className="h-12 w-12 rounded-2xl bg-white dark:bg-emerald-900/50 flex items-center justify-center text-2xl shadow-sm">
                            🎓
                        </div>
                        <div>
                            <p className="text-sm font-bold">First Graduate</p>
                            <p className="text-xs text-emerald-600/70">Finish your first course</p>
                        </div>
                    </div>
                </CardContent>
                <div className="absolute -right-4 -bottom-4 text-emerald-100 dark:text-emerald-900/10 scale-150">
                    <Trophy className="h-24 w-24" />
                </div>
            </Card>

            <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-lg">Recent Progress</CardTitle>
                    <CardDescription>Daily activity track</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {[
                            { day: "Mon", val: 80 },
                            { day: "Tue", val: 40 },
                            { day: "Wed", val: 100 },
                            { day: "Thu", val: 65 },
                            { day: "Fri", val: 90 }
                        ].map((d, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <span className="text-xs font-bold text-muted-foreground w-8">{d.day}</span>
                                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${d.val}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

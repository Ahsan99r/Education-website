"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import { BookOpen, CheckCircle, Clock, FileText, PlayCircle, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

interface Lesson {
  id: string;
  title: string;
  type: string;
  isFree: boolean;
  duration?: number;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  level: string;
  duration?: string;
  thumbnail: string | null;
  learningOutcomes?: string;
  instructor: {
    name: string;
    bio: string | null;
  };
  modules: Module[];
}

export default function CourseDetailPage() {
  const params = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/courses/${params.courseId}`
        );
        if (response.data.success) {
          setCourse(response.data.data);
        }
      } catch (error) {
        toast.error("Failed to load course details");
      } finally {
        setIsLoading(false);
      }
    };

    if (params.courseId) {
      fetchCourse();
    }
  }, [params.courseId]);

  if (isLoading) {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
    );
  }

  if (!course) {
    return (
        <div className="flex h-screen flex-col items-center justify-center gap-4">
            <h1 className="text-2xl font-bold">Course not found</h1>
            <Button asChild><a href="/courses">Back to Courses</a></Button>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      {/* Hero Header */}
      <div className="bg-gray-900 text-white py-12 lg:py-16">
        <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
                <div className="lg:col-span-2 space-y-4">
                     <div className="flex gap-2">
                        <Badge variant="secondary" className="bg-blue-600 text-white hover:bg-blue-700">{course.level}</Badge>
                     </div>
                     <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">{course.title}</h1>
                     <p className="text-gray-400 text-lg">{course.description}</p>
                     
                     <div className="flex items-center gap-4 text-sm text-gray-300 pt-4">
                        <div className="flex items-center gap-1">
                            <ShieldCheck className="h-4 w-4" />
                            Last updated {new Date().toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {course.modules.length} Modules
                        </div>
                     </div>
                     
                     <div className="flex items-center gap-2 pt-2">
                        <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                            {course.instructor.name.charAt(0)}
                        </div>
                        <span className="font-medium">Created by {course.instructor.name}</span>
                     </div>
                </div>
            </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
            
            {/* Main Content: Curriculum */}
            <div className="lg:col-span-2 space-y-8">
                
                {/* Learning Outcomes */}
                {course.learningOutcomes && (
                    <div className="border rounded-xl bg-white dark:bg-gray-800 p-6 shadow-sm">
                        <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {(() => {
                                try {
                                    const outcomes = JSON.parse(course.learningOutcomes || "[]");
                                    return Array.isArray(outcomes) ? outcomes.map((outcome: string, i: number) => (
                                        <div key={i} className="flex gap-2">
                                            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                                            <span className="text-sm">{outcome}</span>
                                        </div>
                                    )) : null;
                                } catch (e) {
                                    return <p className="text-sm">{course.learningOutcomes}</p>;
                                }
                            })()}
                        </div>
                    </div>
                )}

                <div className="border rounded-xl bg-white dark:bg-gray-800 p-6 shadow-sm">
                    <h2 className="text-2xl font-bold mb-6">Course Content</h2>
                    <div className="space-y-4">
                        {course.modules.map((module) => (
                            <div key={module.id} className="border rounded-lg overflow-hidden">
                                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 font-semibold border-b flex justify-between">
                                    <span>{module.title}</span>
                                    <span className="text-xs text-muted-foreground font-normal">{module.lessons.length} lessons</span>
                                </div>
                                <div className="divide-y">
                                    {module.lessons.map((lesson) => (
                                        <div key={lesson.id} className="p-4 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            {lesson.type === 'VIDEO' ? <PlayCircle className="h-4 w-4 text-muted-foreground" /> : <FileText className="h-4 w-4 text-muted-foreground" />}
                                            <span className="text-sm flex-1">{lesson.title}</span>
                                            {lesson.isFree ? (
                                                <Badge variant="outline" className="text-green-600 border-green-200">Preview</Badge>
                                            ) : (
                                                <CheckCircle className="h-4 w-4 text-gray-200 dark:text-gray-700" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sidebar: Pricing & Action */}
                      <div className="lg:col-span-1">
                        <Card className="sticky top-20 border-2 border-primary/10 shadow-lg overflow-hidden">
            
                    <CardContent className="p-6 space-y-6">
                        <div className="aspect-video rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4 overflow-hidden border">
                             {course.thumbnail ? (
                                <img 
                                    src={course.thumbnail} 
                                    alt={course.title} 
                                    className="w-full h-full object-cover"
                                />
                             ) : (
                                <PlayCircle className="h-16 w-16 text-gray-400" />
                             )}
                        </div>
                        <div className="space-y-2">
                             <div className="text-3xl font-bold">
                                {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
                             </div>
                             <Button className="w-full" size="lg" asChild>
                                <a href={`/enroll?courseId=${course.id}`}>Enroll Now</a>
                             </Button>
                             <p className="text-xs text-center text-muted-foreground">30-Day Money-Back Guarantee</p>
                        </div>
                        
                        <div className="space-y-3 pt-4 border-t">
                            <h4 className="font-semibold text-sm">This course includes:</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" /> {course.duration || "Self-paced"}
                                </li>
                                <li className="flex items-center gap-2">
                                    <FileText className="h-4 w-4" /> Access on mobile and TV
                                </li>
                                <li className="flex items-center gap-2">
                                    <ShieldCheck className="h-4 w-4" /> Certificate of completion
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
      </div>
    </div>
  );
}

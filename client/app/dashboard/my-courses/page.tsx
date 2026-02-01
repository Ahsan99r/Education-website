"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { BookOpen, PlayCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Enrollment {
  id: string;
  progress: number;
  course: {
    id: string;
    title: string;
    thumbnail: string | null;
    description: string;
    category: string;
    instructor: { name: string };
    _count: { modules: number };
  }
}

export default function MyCoursesPage() {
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

  if (isLoading) {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">My Courses</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-[300px] rounded-lg bg-gray-100 dark:bg-gray-800 animate-pulse" />
                ))}
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
        <p className="text-muted-foreground">
          Continue where you left off. You are enrolled in {enrollments.length} courses.
        </p>
      </div>

      {enrollments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg bg-muted/30">
            <div className="rounded-full bg-muted p-4 mb-4">
                <BookOpen className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No courses yet</h2>
            <p className="text-muted-foreground mb-6 max-w-sm">
                You haven't enrolled in any courses yet. Browse our catalog to find something new to learn.
            </p>
            <Button asChild>
                <Link href="/courses">Browse Courses</Link>
            </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {enrollments.map((enrollment) => (
            <Card key={enrollment.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative bg-muted group">
                {enrollment.course.thumbnail ? (
                  <img
                    src={enrollment.course.thumbnail}
                    alt={enrollment.course.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-800">
                    <BookOpen className="h-12 w-12 text-gray-400" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" size="sm" className="gap-2" asChild>
                        <Link href={`/courses/${enrollment.course.id}`}>
                            <PlayCircle className="h-4 w-4" /> Resume
                        </Link>
                    </Button>
                </div>
              </div>
              
              <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-xs">{enrollment.course.category || "General"}</Badge>
                </div>
                <h3 className="font-semibold text-lg line-clamp-1" title={enrollment.course.title}>
                    {enrollment.course.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                    by {enrollment.course.instructor?.name || "Instructor"}
                </p>
              </CardHeader>
              
              <CardContent className="p-4 pt-2 flex-grow">
                 <div className="space-y-2 mt-2">
                    <div className="flex justify-between text-xs font-medium">
                        <span>Progress</span>
                        <span>{Math.round(enrollment.progress)}%</span>
                    </div>
                    <Progress value={enrollment.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground pt-1">
                        {enrollment.progress === 100 ? "Completed" : enrollment.progress > 0 ? "In Progress" : "Not Started"}
                    </p>
                 </div>
              </CardContent>
              
              <CardFooter className="p-4 pt-0">
                <Button className="w-full" asChild>
                  <Link href={`/courses/${enrollment.course.id}`}>
                    {enrollment.progress > 0 ? "Continue Learning" : "Start Course"}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

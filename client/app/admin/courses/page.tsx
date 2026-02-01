"use client"

import { useEffect, useState } from "react"

import axios from "axios"

import {

  Table,

  TableBody,

  TableCell,

  TableHead,

  TableHeader,

  TableRow,

} from "@/components/ui/table"

import { Badge } from "@/components/ui/badge"

import { Button } from "@/components/ui/button"

import { BookOpen, Edit, Eye, MoreHorizontal, Pencil, Plus, Trash } from "lucide-react"

import Link from "next/link"

import { toast } from "sonner"

import {

    AlertDialog,

    AlertDialogAction,

    AlertDialogCancel,

    AlertDialogContent,

    AlertDialogDescription,

    AlertDialogFooter,

    AlertDialogHeader,

    AlertDialogTitle,

    AlertDialogTrigger,

} from "@/components/ui/alert-dialog"



interface Course {

  id: string;

  title: string;

  instructor: {

    name: string;

  };

  price: number;

  isPublished: boolean;

  level: string;

  thumbnail: string | null;

}



export default function CoursesPage() {

  const [courses, setCourses] = useState<Course[]>([])

  const [isLoading, setIsLoading] = useState(true)



  const fetchCourses = async () => {

    try {

      const response = await axios.get(

        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/courses`

      );

      if (response.data.success) {

        setCourses(response.data.data);

      }

    } catch (error) {

      console.error("Failed to fetch courses", error)

    } finally {

      setIsLoading(false)

    }

  }



  useEffect(() => {

    fetchCourses()

  }, [])



  const handleDelete = async (courseId: string) => {

    try {

      await axios.delete(

        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/courses/${courseId}`,

        { withCredentials: true }

      );

      toast.success("Course deleted successfully");

      fetchCourses();

    } catch (error) {

      console.error("Failed to delete course", error);

      toast.error("Failed to delete course");

    }

  };



  return (

    <div className="space-y-6">

      <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">Manage Courses</h1>

            <p className="text-muted-foreground">View and manage all courses in your platform.</p>

          </div>

          <Button asChild>

            <Link href="/instructor/create" className="gap-2">

              <Plus className="h-4 w-4" /> Create Course

            </Link>

          </Button>

      </div>

      

      <div className="rounded-xl border bg-white dark:bg-gray-800 shadow-sm overflow-hidden">

        <Table>

          <TableHeader className="bg-gray-50 dark:bg-gray-900/50">

            <TableRow>

              <TableHead>Course</TableHead>

              <TableHead>Instructor</TableHead>

              <TableHead>Level</TableHead>

              <TableHead>Price</TableHead>

              <TableHead>Status</TableHead>

              <TableHead className="text-right">Actions</TableHead>

            </TableRow>

          </TableHeader>

          <TableBody>

            {isLoading ? (

               <TableRow>

                 <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">Loading courses...</TableCell>

               </TableRow>

            ) : courses.length === 0 ? (

               <TableRow>

                 <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">No courses found.</TableCell>

               </TableRow>

            ) : (

              courses.map((course) => (

                <TableRow key={course.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50">

                  <TableCell className="font-semibold">

                    <div className="flex items-center gap-3">

                        <div className="h-10 w-16 rounded overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0 border">

                            {course.thumbnail ? (

                                <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />

                            ) : (

                                <div className="w-full h-full flex items-center justify-center text-gray-400">

                                    <BookOpen className="h-4 w-4" />

                                </div>

                            )}

                        </div>

                        <span className="truncate max-w-[200px]">{course.title}</span>

                    </div>

                  </TableCell>

                  <TableCell>{course.instructor?.name || "Unknown"}</TableCell>

                  <TableCell>

                    <Badge variant="outline">{course.level}</Badge>

                  </TableCell>

                  <TableCell className="font-medium">

                    {course.price === 0 ? "Free" : `${course.price.toFixed(2)}`}

                  </TableCell>

                  <TableCell>

                      <Badge variant={course.isPublished ? 'default' : 'secondary'}>

                          {course.isPublished ? 'Published' : 'Draft'}

                      </Badge>

                  </TableCell>

                  <TableCell className="text-right">

                    <div className="flex justify-end gap-2">

                        <Button variant="ghost" size="icon" asChild title="View Details">

                            <Link href={`/courses/${course.id}`}><Eye className="h-4 w-4" /></Link>

                        </Button>

                        <Button variant="ghost" size="icon" title="Edit Course" asChild>

                            <Link href={`/instructor/courses/${course.id}`}>

                                <Pencil className="h-4 w-4 text-blue-600" />

                            </Link>

                        </Button>

                        <AlertDialog>

                            <AlertDialogTrigger asChild>

                                <Button variant="ghost" size="icon" title="Delete Course">

                                    <Trash className="h-4 w-4 text-red-600" />

                                </Button>

                            </AlertDialogTrigger>

                            <AlertDialogContent>

                                <AlertDialogHeader>

                                    <AlertDialogTitle>Delete this course?</AlertDialogTitle>

                                    <AlertDialogDescription>

                                        This action is permanent and cannot be undone.

                                    </AlertDialogDescription>

                                </AlertDialogHeader>

                                <AlertDialogFooter>

                                    <AlertDialogCancel>Cancel</AlertDialogCancel>

                                    <AlertDialogAction onClick={() => handleDelete(course.id)} className="bg-red-600">

                                        Delete

                                    </AlertDialogAction>

                                </AlertDialogFooter>

                            </AlertDialogContent>

                        </AlertDialog>

                    </div>

                  </TableCell>

                </TableRow>

              ))

            )}

          </TableBody>

        </Table>

      </div>

    </div>

  )

}

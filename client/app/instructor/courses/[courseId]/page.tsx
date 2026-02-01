"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Trash, Save, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const formSchema = z.object({
  title: z.string().min(1, {
    message: "Title is required",
  }),
  description: z.string().optional(),
  price: z.coerce.number().optional(),
  level: z.string().optional(),
  categoryId: z.string().optional(),
  thumbnail: z.string().optional(),
  isPublished: z.boolean().default(false),
});

interface CourseEditPageProps {
  params: {
    courseId: string;
  };
}

export default function CourseEditPage({ params }: CourseEditPageProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      level: "",
      categoryId: "",
      thumbnail: "",
      isPublished: false,
    },
  });

  const { isSubmitting, isValid } = form.formState;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [courseRes, categoriesRes] = await Promise.all([
            axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/courses/${params.courseId}`),
            axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/categories`)
        ]);

        if (courseRes.data.success) {
            const course = courseRes.data.data;
            form.reset({
                title: course.title,
                description: course.description || "",
                price: course.price,
                level: course.level || "",
                categoryId: course.categoryId || "",
                thumbnail: course.thumbnail || "",
                isPublished: course.isPublished,
            });
        }
        
        if (categoriesRes.data.success) {
            setCategories(categoriesRes.data.data);
        }

      } catch (error) {
        console.error("Failed to fetch data", error);
        toast.error("Failed to load course data");
        router.push("/instructor/courses");
      }
    };

    fetchData();
  }, [params.courseId, form, router]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setIsLoading(true);
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/courses/${params.courseId}`,
        values,
        { withCredentials: true }
      );
      toast.success("Course updated");
      router.refresh();
    } catch (error) {
        console.error("Update failed", error);
        toast.error("Something went wrong");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col gap-y-2">
            <Link href="/instructor/courses" className="flex items-center text-sm hover:opacity-75 transition mb-2">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to courses
            </Link>
            <h1 className="text-2xl font-bold">Course Setup</h1>
            <span className="text-sm text-slate-700">
                Complete all fields
            </span>
        </div>
        <div className="flex items-center gap-x-2">
            <Button disabled={isLoading || isSubmitting} onClick={form.handleSubmit(onSubmit)}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
            </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Title */}
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Course Title</FormLabel>
                            <FormControl>
                                <Input disabled={isSubmitting} placeholder="e.g. 'Advanced Web Development'" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Description */}
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea disabled={isSubmitting} placeholder="e.g. 'This course will teach you...'" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                {/* Price */}
                 <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Price ($)</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.01" disabled={isSubmitting} placeholder="e.g. '29.99'" {...field} />
                            </FormControl>
                            <FormDescription>Set to 0 for free courses</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                 {/* Level */}
                 <FormField
                    control={form.control}
                    name="level"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select level" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="BEGINNER">Beginner</SelectItem>
                                    <SelectItem value="INTERMEDIATE">Intermediate</SelectItem>
                                    <SelectItem value="ADVANCED">Advanced</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Category */}
                 <FormField
                    control={form.control}
                    name="categoryId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem key={category.id} value={category.id}>
                                            {category.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Thumbnail URL (Simplification for now, ideal would be file upload) */}
                <FormField
                    control={form.control}
                    name="thumbnail"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Thumbnail URL</FormLabel>
                            <FormControl>
                                <Input disabled={isSubmitting} placeholder="https://example.com/image.jpg" {...field} />
                            </FormControl>
                            <FormDescription>Link to an image for your course cover.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                 {/* Publishing Status */}
                 <FormField
                    control={form.control}
                    name="isPublished"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Published</FormLabel>
                                <FormDescription>
                                    Make this course visible to students.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    disabled={isSubmitting}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />

            </form>
        </Form>
      </div>
    </div>
  );
}

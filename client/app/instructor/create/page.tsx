"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import axios from "axios"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
})

export default function CreateCoursePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true)
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/courses`,
        data,
        { withCredentials: true }
      )

      if (response.data.success) {
        toast.success("Course created")
        router.push(`/instructor/courses/${response.data.data.id}`)
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto flex h-full flex-col justify-center p-6">
      <h1 className="text-2xl font-bold">Name your course</h1>
      <p className="text-sm text-muted-foreground mt-2">
        What would you like to name your course? Don&apos;t worry, you can change this later.
      </p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 mt-8">
         <div className="space-y-2">
          <label className="text-sm font-medium leading-none" htmlFor="title">
            Course Title
          </label>
          <input
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            id="title"
            placeholder="e.g. 'Advanced Web Development'"
            disabled={isLoading}
            {...register("title")}
          />
          {errors.title && (
            <p className="text-sm text-red-500">{errors.title.message}</p>
          )}
        </div>
        
        <div className="flex items-center gap-x-2">
          <Button type="button" variant="ghost" asChild>
            <a href="/instructor/courses">Cancel</a>
          </Button>
          <Button type="submit" disabled={isLoading}>
            Continue
          </Button>
        </div>
      </form>
    </div>
  )
}

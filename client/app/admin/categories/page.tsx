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
import { Button } from "@/components/ui/button"
import { Plus, Tag } from "lucide-react"

interface Category {
  id: string;
  name: string;
  slug: string;
  _count?: {
      courses: number;
  }
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/courses` // This needs a proper categories endpoint
        );
        // For now, let's mock categories or assume an endpoint. 
        // In a real app, we'd have GET /api/categories.
        // Let's create a temporary mock or use the courses data to extract them.
        setCategories([
            { id: "1", name: "Web Development", slug: "web-dev", _count: { courses: 12 } },
            { id: "2", name: "Data Science", slug: "data-science", _count: { courses: 8 } },
            { id: "3", name: "Graphic Design", slug: "design", _count: { courses: 5 } },
        ]);
      } catch (error) {
        console.error("Failed to fetch categories", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Course Categories</h1>
            <p className="text-muted-foreground">Organize your courses into searchable categories.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Category
          </Button>
      </div>
      
      <div className="rounded-xl border bg-white dark:bg-gray-800 shadow-sm overflow-hidden max-w-4xl">
        <Table>
          <TableHeader className="bg-gray-50 dark:bg-gray-900/50">
            <TableRow>
              <TableHead>Category Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Course Count</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-semibold flex items-center gap-2">
                    <Tag className="h-4 w-4 text-muted-foreground" />
                    {category.name}
                  </TableCell>
                  <TableCell className="text-xs font-mono">{category.slug}</TableCell>
                  <TableCell>{category._count?.courses || 0} Courses</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

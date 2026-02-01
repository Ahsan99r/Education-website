"use client";

import { useEffect, useState, Suspense } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface Course {
  id: string;
  title: string;
}

interface Batch {
  id: string;
  name: string;
  startDate: string;
  days: string;
  startTime: string;
  endTime: string;
}

function EnrollForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  
  const [selectedCourseId, setSelectedCourseId] = useState(searchParams.get("courseId") || "");
  const [selectedBatchId, setSelectedBatchId] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    mode: "ONLINE"
  });
  
  const [isLoading, setIsLoading] = useState(false);

  // Fetch Courses on Mount
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/courses`
        );
        if (response.data.success) {
          setCourses(response.data.data);
        }
      } catch (error) {
        toast.error("Failed to load courses");
      }
    };
    fetchCourses();
  }, []);

  // Fetch Batches when Course Changes
  useEffect(() => {
    if (!selectedCourseId) {
        setBatches([]);
        return;
    }

    const fetchBatches = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/courses/${selectedCourseId}/batches`
        );
        if (response.data.success) {
          setBatches(response.data.data);
        }
      } catch (error) {
        console.error(error);
        // Don't show error toast here as some courses might not have batches (online only)
      }
    };
    fetchBatches();
  }, [selectedCourseId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/enroll`,
        {
            ...formData,
            courseId: selectedCourseId,
            batchId: selectedBatchId || undefined
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        router.push("/dashboard"); // Redirect to dashboard or success page
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Enrollment failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 flex justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Student Enrollment</CardTitle>
          <CardDescription className="text-center">
            Join our expert-led courses today. Fill out the form below to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Personal Details */}
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium mb-1 block">Full Name</label>
                    <input
                        required
                        type="text"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="text-sm font-medium mb-1 block">Email Address</label>
                    <input
                        required
                        type="email"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div>
                    <label className="text-sm font-medium mb-1 block">Phone Number</label>
                    <input
                        required
                        type="tel"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="+1 234 567 8900"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
                <div>
                    <label className="text-sm font-medium mb-1 block">Mode of Learning</label>
                     <select
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={formData.mode}
                        onChange={(e) => setFormData({...formData, mode: e.target.value})}
                    >
                        <option value="ONLINE">Online (Remote)</option>
                        <option value="OFFLINE">Offline (In-Person)</option>
                    </select>
                </div>
            </div>

            {/* Course Selection */}
            <div className="space-y-4 pt-2 border-t">
                <div>
                    <label className="text-sm font-medium mb-1 block">Select Course</label>
                    <select
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={selectedCourseId}
                        onChange={(e) => setSelectedCourseId(e.target.value)}
                    >
                        <option value="" disabled>Select a course</option>
                        {courses.map(course => (
                            <option key={course.id} value={course.id}>{course.title}</option>
                        ))}
                    </select>
                </div>

                {/* Batch Selection - Only if batches exist */}
                {batches.length > 0 && (
                     <div>
                        <label className="text-sm font-medium mb-1 block">Select Batch / Timing</label>
                        <select
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={selectedBatchId}
                            onChange={(e) => setSelectedBatchId(e.target.value)}
                        >
                            <option value="" disabled>Select a batch</option>
                            {batches.map(batch => (
                                <option key={batch.id} value={batch.id}>
                                    {batch.name} | {batch.days} ({batch.startTime} - {batch.endTime})
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-muted-foreground mt-1">
                            Choose a schedule that fits your availability.
                        </p>
                    </div>
                )}
                 {selectedCourseId && batches.length === 0 && (
                    <div className="p-3 bg-blue-50 text-blue-700 text-sm rounded-md">
                        This course is available Online (Self-Paced). You will get instant access.
                    </div>
                )}
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? "Processing..." : "Submit Enrollment"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function EnrollPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <EnrollForm />
        </Suspense>
    )
}

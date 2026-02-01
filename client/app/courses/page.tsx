"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Filter, Sparkles, BookOpen, Code2, Palette, BarChart3, Terminal } from "lucide-react";

import { CourseCard } from "@/components/course-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Course {
  id: string;
  title: string;
  description?: string;
  price: number;
  level: string;
  duration?: string;
  thumbnail: string | null;
  category: {
    name: string;
  };
  _count?: {
      modules: number;
  }
}

const categories = [
    { name: "All", icon: Sparkles },
    { name: "Web Development", icon: Code2 },
    { name: "Data Science", icon: Terminal },
    { name: "Design", icon: Palette },
    { name: "Marketing", icon: BarChart3 },
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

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
        console.error("Failed to fetch courses", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Filter logic
  const filteredCourses = courses.filter(course => {
      const matchesCategory = activeCategory === "All" || course.category?.name === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      
      {/* 1. HERO SECTION: Immersive Search Experience */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-slate-900">
         {/* Animated Background */}
         <div className="absolute inset-0 z-0 pointer-events-none">
             <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
             <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>
        </div>

        <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
            <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 backdrop-blur-sm mb-6">
                <Sparkles className="h-3 w-3 mr-2 text-indigo-400" />
                Over 200+ New Courses Added
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                Explore Unlimited <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Possibilities</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mb-10">
                Discover courses taught by industry experts. From coding to creative skills, find the perfect path for your career.
            </p>

            {/* Floating Search Bar */}
            <div className="w-full max-w-2xl relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-2">
                    <Search className="h-6 w-6 text-slate-400 ml-3" />
                    <input
                        type="text"
                        placeholder="What do you want to learn today?"
                        className="flex-1 h-12 px-4 bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-400 text-lg"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Button size="lg" className="rounded-lg h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white">
                        Search
                    </Button>
                </div>
            </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER: Sticky & Glassy */}
      <section className="sticky top-16 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="container px-4 py-4 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 min-w-max md:justify-center">
                {categories.map((cat) => (
                    <button
                        key={cat.name}
                        onClick={() => setActiveCategory(cat.name)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                            activeCategory === cat.name
                                ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900"
                                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
                        )}
                    >
                        <cat.icon className="h-4 w-4" />
                        {cat.name}
                    </button>
                ))}
            </div>
        </div>
      </section>

      {/* 3. COURSE GRID */}
      <div className="container px-4 md:px-6 py-12">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {activeCategory === "All" ? "All Courses" : `${activeCategory} Courses`}
                <span className="ml-2 text-sm font-normal text-slate-500">
                    ({filteredCourses.length} results)
                </span>
            </h2>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
                    <Filter className="h-4 w-4" /> Filter
                </Button>
            </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-[350px] rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="group relative">
                  {/* Hover Glow Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative z-10 h-full transition-all duration-300 group-hover:-translate-y-2">
                    <CourseCard
                        id={course.id}
                        title={course.title}
                        description={course.description}
                        category={course.category?.name || "Uncategorized"}
                        price={course.price}
                        level={course.level}
                        duration={course.duration}
                        thumbnail={course.thumbnail}
                        modulesCount={course._count?.modules || 0} 
                    />
                  </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No courses found</h3>
            <p className="text-slate-500 max-w-md mx-auto">
                We couldn't find any courses matching your search. Try adjusting your filters or search terms.
            </p>
            <Button 
                variant="link" 
                className="mt-4 text-blue-600"
                onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
            >
                Clear all filters
            </Button>
          </div>
        )}
      </div>

    </div>
  );
}
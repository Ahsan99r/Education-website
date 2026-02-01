"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, Award, MonitorPlay, Briefcase, CheckCircle2 } from "lucide-react";

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 bg-[#fafbfc]">
        {/* Hero Section - Premium Animated Mesh Gradient */}
        <section className="relative w-full py-20 md:py-32 lg:py-48 overflow-hidden">
          {/* Background Layer with Animation */}
          <div className="absolute inset-0 z-0 bg-slate-950">
            {/* Animated Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-blob motion-reduce:hidden"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-blob animation-delay-2000 motion-reduce:hidden"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-blob animation-delay-4000 motion-reduce:hidden"></div>
            
            {/* Base Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-slate-900/90 to-purple-900/90"></div>
            
            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          </div>
          
          <div className="container relative z-10 px-4 md:px-6">
            <div className="flex flex-col items-center space-y-8 text-center">
              <div className="space-y-4 max-w-[800px]">
                <div className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm border border-white/20 mb-4">
                  ✨ Learning without limits
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  Learn Skills for <span className="text-blue-200">Your Future</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-indigo-100 md:text-xl lg:text-2xl font-light leading-relaxed">
                  Master new skills with our industry-leading instructors. Join thousands of students boosting their careers today.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="h-14 px-10 text-lg bg-white text-indigo-700 hover:bg-indigo-50 shadow-xl shadow-indigo-900/20" asChild>
                   <Link href="/courses">Enroll Now</Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-transparent h-14 px-10 text-lg border-white/30 text-white hover:bg-white/10 backdrop-blur-sm" asChild>
                   <Link href="/courses">View Courses</Link>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Decorative Bottom Wave/Curve */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M1200 120L0 120 309.19 0 1200 120z" className="fill-[#fafbfc]"></path>
            </svg>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="w-full py-24 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
               <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-slate-900">Why Choose Us?</h2>
               <p className="max-w-[800px] text-slate-600 md:text-xl leading-relaxed">
                 We provide comprehensive learning solutions to help you achieve your career goals with a focus on practical results.
               </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl mb-6">
                  <GraduationCap className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Expert Teachers</h3>
                <p className="text-slate-600 leading-relaxed">Learn from industry veterans and subject matter experts who live what they teach.</p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1">
                <div className="p-4 bg-green-50 text-green-600 rounded-2xl mb-6">
                  <Award className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Certified Courses</h3>
                <p className="text-slate-600 leading-relaxed">Earn recognized certificates that actually hold value in the global job market.</p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1">
                <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl mb-6">
                  <MonitorPlay className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Flexible Learning</h3>
                <p className="text-slate-600 leading-relaxed">Online or offline? Your choice. Access our curriculum whenever and wherever suits you best.</p>
              </div>

              {/* Feature 4 */}
              <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1">
                <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl mb-6">
                  <Briefcase className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Job Support</h3>
                <p className="text-slate-600 leading-relaxed">Dedicated placement assistance, resume workshops, and mock interview preparation.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-24 bg-slate-900 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/50 to-purple-900/50"></div>
             <div className="container relative z-10 px-4 md:px-6 text-center">
                 <div className="max-w-[800px] mx-auto space-y-6">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">Ready to Start Your Journey?</h2>
                    <p className="text-indigo-100/80 md:text-xl font-light">
                        Join thousands of students who have transformed their careers through our practical and deep learning approach.
                    </p>
                    <div className="pt-6">
                      <Button variant="secondary" size="lg" className="h-14 px-10 text-lg bg-indigo-600 text-white hover:bg-indigo-700 border-none" asChild>
                          <Link href="/auth/register">Get Started Now</Link>
                      </Button>
                    </div>
                 </div>
             </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 Acme EdTech. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

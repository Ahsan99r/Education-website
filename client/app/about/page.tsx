"use client";

import { CheckCircle2, Globe, GraduationCap, Users, Lightbulb, Target, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* 1. HERO SECTION: Immersive Dark Gradient with Animation */}
      <section className="relative w-full py-24 md:py-32 lg:py-48 overflow-hidden bg-slate-900 text-white">
        {/* Animated Background Layers */}
        <div className="absolute inset-0 z-0">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-blob"></div>
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-blob animation-delay-2000"></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center">
          <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-300 backdrop-blur-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
            Our Story
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400">
            Empowering the World <br /> Through Knowledge.
          </h1>
          <p className="mx-auto max-w-2xl text-lg md:text-xl text-slate-300 leading-relaxed">
            We are more than just an EdTech platform. We are a community of learners, educators, and innovators building the future of education together.
          </p>
        </div>
      </section>

      {/* 2. STATS SECTION: Floating Glass Cards */}
      <section className="relative z-20 -mt-16 container px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
                { label: "Active Students", value: "50k+", icon: Users, color: "text-blue-500" },
                { label: "Expert Courses", value: "200+", icon: GraduationCap, color: "text-purple-500" },
                { label: "Instructors", value: "150+", icon: Lightbulb, color: "text-yellow-500" },
                { label: "Countries", value: "30+", icon: Globe, color: "text-teal-500" },
            ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center border border-slate-100 dark:border-slate-700 transition-transform hover:-translate-y-1">
                    <stat.icon className={`h-8 w-8 mb-3 ${stat.color}`} />
                    <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
                </div>
            ))}
        </div>
      </section>

      {/* 3. MISSION & VISION: Modern Split Layout */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl blur-lg opacity-30"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                    <img 
                        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80" 
                        alt="Team collaboration" 
                        className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                    />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
                    <div className="flex items-center gap-3 mb-2">
                        <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                        <span className="font-bold text-slate-900 dark:text-white">Student First</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Everything we do is focused on improving the learner's journey.</p>
                </div>
            </div>

            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Driven by Purpose</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                        Education is the most powerful weapon which you can use to change the world. We believe that quality education should be accessible, affordable, and engaging for everyone.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="flex gap-4">
                        <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                            <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2">Our Mission</h3>
                            <p className="text-slate-600 dark:text-slate-400">To democratize education by connecting expert instructors with eager learners through technology.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="h-12 w-12 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0">
                            <Lightbulb className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2">Our Vision</h3>
                            <p className="text-slate-600 dark:text-slate-400">To become the world's most trusted platform for career transformation and lifelong learning.</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VALUES SECTION: Grid of Cards */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold mb-16 text-slate-900 dark:text-white">Core Values That Define Us</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { title: "Innovation", desc: "We constantly push boundaries to create better learning experiences.", icon: Lightbulb },
                    { title: "Integrity", desc: "We are honest, transparent, and committed to doing what's best for our students.", icon: CheckCircle2 },
                    { title: "Community", desc: "We foster a supportive environment where everyone helps each other grow.", icon: Users },
                ].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 dark:border-slate-700 text-left">
                        <div className="h-12 w-12 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center mb-6">
                            <item.icon className="h-6 w-6 text-slate-900 dark:text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 dark:text-white">{item.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA: Final Impact */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container relative z-10 px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Be Part of the Revolution</h2>
            <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">Whether you want to learn a new skill or teach what you know, there is a place for you here.</p>
            <div className="flex justify-center gap-4">
                <Button size="lg" className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white" asChild>
                    <Link href="/auth/register">Join as Student</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 border-slate-600 text-white hover:bg-slate-800 hover:text-white" asChild>
                    <Link href="/instructor/create">Become Instructor</Link>
                </Button>
            </div>
        </div>
      </section>

    </div>
  );
}
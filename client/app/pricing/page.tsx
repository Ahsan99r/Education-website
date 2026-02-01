"use client";

import { Check, HelpCircle, Minus, Zap, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for exploring new topics and basic learning.",
    features: [
      "Access to 5 free courses",
      "Basic community support",
      "Mobile app access",
      "Standard quizzes",
    ],
    missing: ["Certificate of completion", "Offline downloads", "Mentor support"],
    cta: "Start for Free",
    popular: false,
    gradient: "from-slate-200 to-slate-100",
  },
  {
    name: "Pro Learner",
    price: "$29",
    period: "per month",
    description: "Everything you need to fast-track your career.",
    features: [
      "Unlimited access to all courses",
      "Official Certificates",
      "Priority Mentor Support",
      "Offline downloads",
      "Project-based learning",
      "Exclusive workshops",
    ],
    missing: [],
    cta: "Get Pro Access",
    popular: true,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    name: "Team",
    price: "$99",
    period: "per month",
    description: "Upskill your entire team with advanced analytics.",
    features: [
      "5 Team member accounts",
      "Team progress tracking",
      "Admin dashboard",
      "SSO & Advanced Security",
      "Custom learning paths",
    ],
    missing: [],
    cta: "Contact Sales",
    popular: false,
    gradient: "from-blue-500 to-cyan-500",
  },
];

const faqs = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, absolutely. There are no lock-in contracts. You can cancel your subscription from your dashboard settings at any time.",
  },
  {
    q: "Do you offer student discounts?",
    a: "We offer a 50% discount for verified university students. Please contact our support team with your student ID to get approved.",
  },
  {
    q: "Are the certificates recognized?",
    a: "Yes, our certificates are industry-recognized and can be added to your LinkedIn profile. We partner with top tech companies to ensure curriculum relevance.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and Apple Pay.",
  },
];

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      
      {/* 1. HERO SECTION: Deep Animated Gradient */}
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden bg-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
             <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
             <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>

        <div className="container relative z-10 px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Invest in Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Future</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
                Choose the plan that fits your learning goals. <br className="hidden md:block" />
                Transparent pricing. No hidden fees. Cancel anytime.
            </p>

            {/* Toggle Switch (Visual Only) */}
            <div className="flex items-center justify-center gap-4 mb-8">
                <span className={cn("text-sm font-medium transition-colors", !isAnnual ? "text-white" : "text-slate-400")}>Monthly</span>
                <button 
                    onClick={() => setIsAnnual(!isAnnual)}
                    className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-indigo-600"
                >
                    <span className={cn("pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out", isAnnual ? "translate-x-5" : "translate-x-0")} />
                </button>
                <span className={cn("text-sm font-medium transition-colors", isAnnual ? "text-white" : "text-slate-400")}>
                    Yearly <span className="text-green-400 text-xs ml-1 font-bold">(-20%)</span>
                </span>
            </div>
        </div>
      </section>

      {/* 2. PRICING CARDS: Floating Overlap */}
      <section className="relative z-20 -mt-24 pb-24">
        <div className="container px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {plans.map((plan) => (
                    <div 
                        key={plan.name}
                        className={cn(
                            "relative rounded-2xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-2",
                            plan.popular 
                                ? "bg-slate-900 text-white shadow-2xl shadow-indigo-500/20 border border-indigo-500/50 scale-105 z-10" 
                                : "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xl border border-slate-100 dark:border-slate-700"
                        )}
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                                Most Popular
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-lg font-semibold opacity-90">{plan.name}</h3>
                            <div className="mt-4 flex items-baseline gap-1">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                <span className="text-sm opacity-70">/{plan.period}</span>
                            </div>
                            <p className="mt-4 text-sm opacity-70 leading-relaxed">
                                {plan.description}
                            </p>
                        </div>

                        <div className="flex-1 space-y-4 mb-8">
                            {plan.features.map((feature) => (
                                <div key={feature} className="flex items-start gap-3 text-sm">
                                    <div className={cn("rounded-full p-1 mt-0.5 shrink-0", plan.popular ? "bg-indigo-500/20 text-indigo-300" : "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400")}>
                                        <Check className="h-3 w-3" />
                                    </div>
                                    <span className="opacity-90">{feature}</span>
                                </div>
                            ))}
                            {plan.missing.map((feature) => (
                                <div key={feature} className="flex items-start gap-3 text-sm opacity-50">
                                    <div className="rounded-full p-1 mt-0.5 shrink-0 bg-slate-100 text-slate-400 dark:bg-slate-800">
                                        <Minus className="h-3 w-3" />
                                    </div>
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <Button 
                            size="lg" 
                            className={cn(
                                "w-full font-semibold h-12",
                                plan.popular 
                                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-none shadow-lg shadow-indigo-900/50" 
                                    : "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-700 dark:text-white"
                            )}
                            asChild
                        >
                            <Link href="/auth/register">{plan.cta}</Link>
                        </Button>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 3. FAQ SECTION: Clean & Readable */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container px-4 max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Frequently Asked Questions</h2>
                <p className="text-slate-600 dark:text-slate-400">Everything you need to know about the product and billing.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-10">
                {faqs.map((faq, i) => (
                    <div key={i} className="space-y-3">
                        <h3 className="font-semibold text-lg text-slate-900 dark:text-white flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-indigo-500 shrink-0 mt-1" />
                            {faq.q}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed pl-8">
                            {faq.a}
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 4. ENTERPRISE CTA: Premium Banner */}
      <section className="py-24">
        <div className="container px-4">
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 px-6 py-16 md:px-16 md:py-20 text-center max-w-5xl mx-auto shadow-2xl">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-[60px] opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-overlay filter blur-[60px] opacity-20"></div>

                <div className="relative z-10 space-y-8">
                    <Badge variant="secondary" className="bg-blue-500/10 text-blue-300 border-blue-500/20 px-4 py-1">Enterprise</Badge>
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Need a custom solution?</h2>
                    <p className="text-indigo-100 max-w-2xl mx-auto text-lg">
                        We offer tailored learning paths, dedicated success managers, and API access for large organizations.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="h-14 px-8 bg-white text-slate-900 hover:bg-slate-100">
                            Contact Sales
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 px-8 border-slate-700 text-white hover:bg-slate-800 hover:text-white">
                            View API Docs
                        </Button>
                    </div>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
}
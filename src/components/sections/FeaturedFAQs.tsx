"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HelpCircle, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Curated top 5 questions for the homepage
const featuredFaqs = [
    {
        question: "When can I start taking driving lessons?",
        answer: "Whenever you are ready! Ideally, you should start taking driving lessons as soon as you get your learner’s permit. Lessons are most effective if you are new to driving."
    },
    {
        question: "How many driving lessons will I need?",
        answer: "Everyone is different. Usually for beginners, around 20 hours with a trainer builds a strong foundation. We assess your skill level in the first lesson and create a plan for you."
    },
    {
        question: "Do you have dual controlled vehicles?",
        answer: "Yes. All vehicles at MyLife Driving School are fitted with dual controls. Your safety is our priority, and our cars allow instructors to intervene if necessary."
    },
    {
        question: "Are driving lessons necessary to get a license?",
        answer: "While optional, they are highly recommended. Accredited instructors teach you the specific skills and observation habits required to pass the practical driving test on your first attempt."
    },
    {
        question: "What is the best driving school for nervous drivers?",
        answer: "MyLife specialises in nervous drivers. Our instructors are patient, friendly, and never yell. We focus on building your confidence at your own pace."
    }
];

export function FeaturedFAQs() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-brand-yellow/10 text-brand-black px-4 py-2 rounded-full mb-6 border border-brand-yellow/20">
                        <HelpCircle className="w-5 h-5 fill-current text-brand-yellow" />
                        <span className="font-bold uppercase tracking-wider text-sm">Common Questions</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-brand-black">
                        Got Questions? <span className="text-brand-yellow">We Have Answers.</span>
                    </h2>
                </div>

                <div className="max-w-4xl mx-auto space-y-4 mb-12">
                    {featuredFaqs.map((faq, index) => (
                        <FeaturedFAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/resources/faqs">
                        <Button className="bg-brand-black text-white px-10 py-4 rounded-full text-lg hover:bg-brand-black/80 transition-all flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl hover:-translate-y-1">
                            View All FAQs
                            <ChevronRight className="w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}

function FeaturedFAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <button
                fullWidth
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-left group-hover:bg-gray-100 transition-colors"
            >
                <span className="text-lg md:text-xl font-bold font-heading text-brand-black">{question}</span>
                {isOpen ? (
                    <ChevronUp className="w-6 h-6 text-brand-yellow shrink-0" />
                ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 shrink-0 group-hover:text-brand-black" />
                )}
            </button>
            <div
                className={cn(
                    "px-6 pb-6 text-gray-600 leading-relaxed text-base md:text-lg transition-all duration-300 ease-in-out",
                    isOpen ? "opacity-100 max-h-[300px]" : "opacity-0 max-h-0 hidden"
                )}
            >
                {answer}
            </div>
        </div>
    );
}

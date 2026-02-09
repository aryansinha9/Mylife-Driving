"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "When can I start taking driving lessons?",
        answer: "Whenever you are ready! Ideally, you should start taking driving lessons as soon as you get your learner’s permit. Lessons are most effective if you are new to driving. Plus, the earlier you learn to drive on your own, the sooner you can get rid of the inconvenience of travelling on trains and public buses."
    },
    {
        question: "What do I need before joining driving classes?",
        answer: "To legally drive on Australian roads or anywhere else for that matter, there are certain things you MUST do. This includes obtaining a driver’s license, which, in turn, requires you to pass a road rules theory test along with an actual driving test."
    },
    {
        question: "How much do driving lessons cost?",
        answer: "MyLife provides a variety of packages at different rates. Generally, a one-time one-hour lesson will cost you about $55, while 10 one-hour lessons come in a package of $525. We provide highly affordable driving lessons in Brisbane."
    },
    {
        question: "How many driving lessons will I need?",
        answer: "Everyone learns at a different pace. Whether you are just starting to learn to drive or have been behind the wheel for some time, we offer truly customised driving lessons in Brisbane to all our students. Therefore, we will tailor our lessons to suit your needs and help you learn at your desired pace. Usually for beginners, around 20 hours with a trainer involves a good foundation."
    },
    {
        question: "Are driving lessons necessary to get a license?",
        answer: "Taking professional driving lessons is completely optional, but highly recommended. A professional accredited driving instructor can help you acquire all the skills and knowledge that are crucial for clearing the test and getting your license in the first go."
    },
    {
        question: "Are Driving Lessons Scary?",
        answer: "Unless you are practicing under a strict teacher who rebuffs you at the smallest mistake, driving lessons are not scary at all. Yes, you may experience some degree of anxiety, but that’s only natural. Our friendly instructors will gradually acquaint you with the different car controls and road rules."
    },
    {
        question: "Are Driving Lessons Tax Deductible?",
        answer: "Taking driving lessons is considered a personal, non-deductible expense in almost every country around the world. Unless you are a professional driver and need to complete a course as per legal requirements, you cannot include these expenses in your tax return."
    },
    {
        question: "What are refresher driving lessons?",
        answer: "Refresher driving lessons are the lessons you take once you already have a full driving license. They are a useful way to improve your driving skills, develop road safety intelligence, and boost confidence behind the wheel. If you have been off the road for a prolonged period, these courses are worth your while."
    },
    {
        question: "What are advanced driving lessons?",
        answer: "Advanced driving courses are intensive driver education classes that primarily focus on performance and defensive driving techniques. In our defensive driving course, you will take a fast-track ride to gain experience driving safely in more challenging environments."
    },
    {
        question: "Can you take driving lessons when pregnant?",
        answer: "If you want to, you can. There are no legal restrictions for expecting women to not take driving lessons during their term. All our cars are dual-controlled, which minimises the risk of mishaps."
    },
    {
        question: "How is the driving test marked?",
        answer: "When you appear for your driving test in Brisbane, the examiner will apply a range of assessment criteria to judge your driving skills. Depending on the road safety that it compromises, any mistake you make may be classified as a critical, non-critical, or specific repeated driving error."
    },
    {
        question: "How do driving licence points work?",
        answer: "Every open licensed driver starts with twelve points. Learner Licence and Provisional licence start with four points. Thereafter, any traffic offence that you commit anywhere in Australia will be added to your official driving history. Common offences include speeding, breaking traffic signals, and not wearing a seatbelt."
    },
    {
        question: "Driving - Where to start?",
        answer: "Driving a car involves only three things: Car operation, Familiarity with road rules, and Scanning/Decision-making. Our trained instructors will ensure that you learn everything the correct way."
    },
    {
        question: "What is the best driving school for nervous drivers?",
        answer: "MyLife is proud to be the go-to driving school for nervous drivers in Brisbane. Take a class with our friendly and polite driver instructors and see for yourself."
    },
    {
        question: "How can I avoid being nervous for a driving lesson?",
        answer: "At MyLife, we are super friendly! If it’s your first day, we familiarize you with basic controls. If you have experience, we focus on road safety. Our polite trainers ensure you master skills without nervousness."
    },
    {
        question: "Should I learn on a Manual or Automatic Car?",
        answer: "We recommend taking driving lessons on automatic cars. This is because automatic cars are a lot easier to drive. Automatic cars help you develop smart driving skills and you can switch to learning on manual transmission once you have gained basic road intelligence."
    },
    {
        question: "Are there any lessons for international students?",
        answer: "MyLife offers a special 90-minute lesson for international students to brush up their skills. Our affordable driving courses are designed to help navigate Brisbane roads and understand Queensland road rules."
    },
    {
        question: "Can you reschedule the lesson?",
        answer: "Our students can reschedule the lesson 24 hours before the agreed time. If you do it within 24 hours, the fee will be payable."
    },
    {
        question: "Will I be covered by insurance?",
        answer: "Absolutely. No matter what your skill and experience level may be, it is extremely important to choose a driving school that provides complete insurance. All cars at MyLife are fully insured."
    },
    {
        question: "Do You have Dual Controlled Vehicles?",
        answer: "Yes. All vehicles at MyLife Driving School are fitted with dual controls. Whether you apply for a beginner’s course or attend advanced driver education classes, we will take extra care to make sure you are safe."
    },
    {
        question: "What type of car will I learn in?",
        answer: "At Mylife, we have a range of fully functional and well-maintained cars. Our fleet is the most modern in the industry as all our cars are less than four years old and have a 5-star safety rating."
    }
];

export default function FAQsPage() {
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-brand-yellow px-4 py-2 rounded-full mb-6 border border-white/20">
                        <HelpCircle className="w-5 h-5 fill-current" />
                        <span className="font-bold uppercase tracking-wider text-sm">Help Center</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Frequently Asked <span className="text-brand-yellow">Questions</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 font-light">
                        Everything you need to know about driving lessons in Brisbane.
                    </p>
                </div>
            </section>

            {/* Intro Text */}
            <section className="py-16 border-b border-gray-100">
                <div className="container-custom max-w-4xl mx-auto text-center">
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Taking driving lessons for the first time can seem a bit overwhelming. But you need not worry because we will take you through the basics of the process. The following section highlights everything you need to know before booking a driving lesson in Brisbane.
                    </p>
                    <p className="mt-4 text-lg text-gray-600">
                        If you still don’t find what you are looking for, call us at <a href="tel:0466644107" className="text-brand-black font-bold hover:text-brand-yellow underline">0466 644 107</a> or drop us an email at <a href="mailto:hello@mylifedrivingschool.com.au" className="text-brand-black font-bold hover:text-brand-yellow underline">hello@mylifedrivingschool.com.au</a>.
                    </p>
                </div>
            </section>

            {/* FAQs Accordion */}
            <section className="py-20 bg-gray-50">
                <div className="container-custom max-w-4xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-brand-yellow">
                <div className="container-custom text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-6">
                        Ready to Start?
                    </h2>
                    <p className="text-xl text-brand-black/80 mb-10 font-medium">
                        Get behind the wheel with confidence. Book your first lesson today!
                    </p>
                    <Link href="/contact">
                        <Button className="bg-brand-black text-white px-12 py-6 text-lg rounded-full hover:bg-brand-black/90 shadow-xl transition-transform hover:-translate-y-1">
                            Book Now
                        </Button>
                    </Link>
                </div>
            </section>
        </main>
    );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <button
                fullWidth
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-left"
            >
                <span className="text-xl font-bold font-heading text-brand-black">{question}</span>
                {isOpen ? (
                    <ChevronUp className="w-6 h-6 text-brand-yellow shrink-0" />
                ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 shrink-0" />
                )}
            </button>
            <div
                className={cn(
                    "px-6 pb-6 text-gray-600 leading-relaxed text-lg transition-all duration-300 ease-in-out",
                    isOpen ? "opacity-100 max-h-[500px]" : "opacity-0 max-h-0 hidden"
                )}
            >
                {answer}
            </div>
        </div>
    );
}

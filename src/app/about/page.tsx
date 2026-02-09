"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Heart, Shield, GraduationCap, Clock, Sun, Moon, Smile } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        About <span className="text-brand-yellow">MyLife</span>
                    </h1>

                    {/* Hero Image Placeholder */}
                    <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 mb-12 bg-gray-800">
                        <div className="absolute inset-0 flex items-center justify-center bg-white/5 text-gray-400">
                            <div className="text-center p-6">
                                <span className="text-4xl block mb-2">🎓</span>
                                <p className="text-sm font-medium">Please upload hero image to:<br />public/about/hero-student.jpg</p>
                            </div>
                        </div>
                        <Image
                            src="/about/hero-student.jpg"
                            alt="Happy Driving Student"
                            fill
                            className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-700"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                    </div>

                    <h2 className="text-2xl md:text-4xl font-bold font-heading mb-4 text-white uppercase tracking-wide">
                        Driving School Near You!
                    </h2>
                    <p className="text-xl md:text-2xl text-brand-yellow font-light max-w-3xl mx-auto">
                        Welcome to the Ultimate Driving Experience!
                    </p>
                </div>
            </section>

            {/* Intro Content */}
            <section className="py-20">
                <div className="container-custom max-w-4xl mx-auto space-y-12 text-lg text-gray-600 leading-relaxed">
                    <div className="text-center space-y-6">
                        <p className="text-xl font-medium text-brand-black">
                            Welcome to MyLife Driving School! We have helped thousands of beginners just like you, so you can be assured you’ll be in good hands. We aren’t the best driving school in Brisbane city for nothing.
                        </p>
                        <p>
                            How do you feel about learning how to drive—anxious, nervous, or excited? We understand completely. It’s natural to feel nervous when you take the wheel for the first time, but there’s no need to stress. Our accredited driving instructors are empathetic, patient, and understanding. In their safe, expert hands, you’ll gain confidence quickly and be driving through Brisbane responsibly in no time.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 pt-8">
                        <div>
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-4 flex items-center gap-2">
                                <Shield className="w-6 h-6 text-status-green" />
                                Driving Safely, Driving Responsibly
                            </h3>
                            <p>
                                Responsible driving is essential. Every second on the road involves important decisions, many of which become second nature with experience. MyLife Driving School ensures students understand both confidence and caution. By the end of our lessons, students leave as safe, independent drivers who know road rules thoroughly.
                            </p>
                            <p className="mt-4">
                                From placing your first learner plate on the car to navigating Brisbane’s busiest streets, our instructors are right beside you. Driving opens new opportunities, independence, and freedom.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-4 flex items-center gap-2">
                                <GraduationCap className="w-6 h-6 text-brand-yellow" />
                                Modern, Friendly, and Supportive
                            </h3>
                            <p>
                                At MyLife Driving School, we provide more than instruction—we offer full support. With over 20 years of experience teaching students of all ages and abilities, our instructors use modern techniques and accelerated learning programs to build strong driving habits from the start.
                            </p>
                            <p className="mt-4">
                                Even refresher students benefit from our approach, as instructors identify and correct fundamental mistakes to improve overall driving ability.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-50 border-y border-gray-100">
                <div className="container-custom text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold font-heading text-brand-black mb-6">
                        Why Do You Need Your Driving License Right Away?
                    </h2>
                    <p className="text-lg text-gray-600 mb-10">
                        A driver’s license is a major milestone that unlocks freedom, independence, and new opportunities for work and social life. MyLife Driving School equips students with the skills and knowledge needed to become confident, responsible drivers.
                    </p>
                    <Link href="/Packages">
                        <Button className="bg-brand-yellow text-brand-black hover:bg-brand-yellow/90 text-lg px-12 py-6 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                            Let’s Go Driving
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-4">International License Transfers</h3>
                            <p className="text-gray-600">
                                If you’ve moved to Queensland and need to convert an overseas driver’s licence, or if you’re moving abroad and require an international licence, MyLife Driving School makes the process simple. Our accredited instructors guide you through the entire process so you can get on the road quickly.
                            </p>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-4">Teen Driving Lessons</h3>
                            <p className="text-gray-600">
                                Our teen driving lessons help young drivers learn road rules, driving techniques, decision-making skills, and hazard awareness. We emphasize safe driving habits, awareness, and responsibility while building confidence behind the wheel. We also offer refresher lessons for students preparing for their driving test.
                            </p>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-4">Adult Driving Lessons</h3>
                            <p className="text-gray-600">
                                Adult driving lessons are conducted one-on-one, focusing on road rules, test preparation, and confidence-building. These lessons ensure students feel fully prepared and stress-free before their driving test.
                            </p>
                        </div>
                        {/* Card 4 */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-4">Senior Driving Lessons</h3>
                            <p className="text-gray-600">
                                Our senior driving lessons help drivers refresh skills, stay safe, and maintain independence. We understand how important it is for seniors to continue driving confidently and safely.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why MyLife & Video Section */}
            <section className="py-20 bg-brand-yellow text-brand-black">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-10 text-brand-black">
                                Why MyLife Driving School?
                            </h2>
                            <ul className="space-y-6">
                                {[
                                    { icon: Heart, text: "Holistic approach" },
                                    { icon: Smile, text: "No yelling" },
                                    { icon: CheckCircle2, text: "Seasoned, qualified, accredited driving instructors" },
                                    { icon: CheckCircle2, text: "Friendly instructors" },
                                    { icon: Sun, text: "Weekday and weekend courses available" },
                                    { icon: Moon, text: "Night lessons available" },
                                    { icon: GraduationCap, text: "Tried and tested teaching techniques" },
                                    { icon: Star, text: "Affordable, fun lessons" },
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center shrink-0">
                                            <item.icon className="w-5 h-5 text-brand-black" />
                                        </div>
                                        <span className="text-lg font-medium">{item.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Video Embed */}
                        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-black/10">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/MfsfA0pBCmA"
                                title="MyLife Driving School"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            </section>


        </main>
    );
}

function Star({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
        </svg>
    )
}

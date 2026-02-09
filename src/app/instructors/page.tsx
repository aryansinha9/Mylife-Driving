"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Star, Quote, Heart, Car, Trophy, MapPin, Award } from "lucide-react";

export default function InstructorPage() {
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Meet <span className="text-brand-yellow">Peter Hooper</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 font-light">
                        Certified, Professional Driving Instructor
                    </p>
                    <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 border border-white/20">
                        <p className="text-sm md:text-base font-medium text-brand-yellow uppercase tracking-wider">
                            Committed to Helping You Drive Safely and Confidently
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Profile Section */}
            <section className="py-20">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left Column: Image & Quick Stats */}
                        <div className="lg:col-span-5 space-y-8">
                            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100">
                                {/* Placeholder for Peter's Image - User to upload public/instructors/peter.jpg */}
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-400">
                                    <div className="text-center p-6">
                                        <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                                            <span className="text-4xl">👨‍🏫</span>
                                        </div>
                                        <p className="text-sm font-medium">Please upload photo to:<br />public/instructors/peter.jpg</p>
                                    </div>
                                </div>
                                <Image
                                    src="/instructors/peter.jpg"
                                    alt="Peter Hooper - Driving Instructor"
                                    fill
                                    className="object-cover"
                                    onError={(e) => {
                                        // Hide image on error to show placeholder behind it
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            </div>

                            {/* Badges */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-[#FDF8E4] p-4 rounded-xl border border-brand-yellow/20 flex flex-col items-center text-center">
                                    <div className="w-10 h-10 bg-brand-yellow/10 rounded-full flex items-center justify-center mb-3">
                                        <Heart className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
                                    </div>
                                    <h4 className="font-bold text-brand-black text-sm mb-1">Passionate</h4>
                                    <p className="text-xs text-gray-600">20+ Years Exp.</p>
                                </div>
                                <div className="bg-[#FDF8E4] p-4 rounded-xl border border-brand-yellow/20 flex flex-col items-center text-center">
                                    <div className="w-10 h-10 bg-brand-yellow/10 rounded-full flex items-center justify-center mb-3">
                                        <Star className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
                                    </div>
                                    <h4 className="font-bold text-brand-black text-sm mb-1">Blue Card</h4>
                                    <p className="text-xs text-gray-600">Working With Children</p>
                                </div>
                                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex flex-col items-center text-center col-span-2">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-2 h-2 rounded-full bg-status-green animate-pulse" />
                                        <h4 className="font-bold text-brand-black text-sm">COVID Fully Vaccinated</h4>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Bio Content */}
                        <div className="lg:col-span-7 space-y-8">
                            <div className="prose prose-lg text-gray-600">
                                <p className="lead text-xl text-brand-black font-medium leading-relaxed">
                                    A professional driving instructor with over <span className="text-brand-yellow font-bold">20 years of experience</span>, Peter Hooper is the founder of MyLife Driving School.
                                </p>
                                <p>
                                    He was previously a chef at major hotels such as the Hilton before pursuing his true passion for teaching and mentoring students to become safe and confident drivers.
                                </p>
                                <p>
                                    Peter is known for his caring, patient, and holistic approach. He uses modern teaching techniques and goes above and beyond to support his students, helping them feel comfortable and confident behind the wheel. His friendly and humorous demeanor allows students to openly share fears or concerns, which he addresses thoughtfully and calmly.
                                </p>
                                <p>
                                    For Peter, students always come first. His goal extends beyond helping students pass their driving test—he focuses on ensuring they develop long-term confidence and safe driving habits. He takes pride in seeing students master skills that benefit them for life.
                                </p>

                                <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-brand-yellow my-8">
                                    <p className="italic text-gray-700 m-0">
                                        "Learning to drive with Peter is designed to be calm, focused, and enjoyable. He creates a learning environment that feels supportive rather than stressful."
                                    </p>
                                </div>
                            </div>

                            {/* Personal Interests */}
                            <div>
                                <h3 className="text-2xl font-bold font-heading text-brand-black mb-6 flex items-center gap-3">
                                    <Heart className="w-6 h-6 text-status-red fill-current" />
                                    Outside of Teaching
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {["Cars & Rally Racing", "Cosplay", "Pop Culture", "Cooking", "Traveling", "Meeting New People"].map((interest, i) => (
                                        <span key={i} className="bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-full text-sm font-medium text-gray-700 hover:border-brand-yellow transition-colors">
                                            {interest}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial Feature */}
            <section className="py-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('/pattern.png')] bg-repeat opacity-5" />
                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <Quote className="w-16 h-16 text-brand-yellow mx-auto mb-8 opacity-50" />
                        <p className="text-xl md:text-3xl font-light leading-relaxed mb-10 italic">
                            "I just passed my driving test at Greenslopes Test Centre 1 hour ago and it is all thanks to Peter! I had attended a different driving school two months ago, but MyLife Driving School’s teaching methods are the most effective. Peter is calm yet humorous and helps you build confidence on the road. I highly recommend this driving school for anyone who lacks confidence and prefers a calm instructor."
                        </p>
                        <div className="flex items-center justify-center gap-4">
                            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-brand-yellow">
                                <Image
                                    src="/testimonials/Danica.jpeg"
                                    alt="Danica"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="text-left">
                                <h4 className="text-xl font-bold font-heading text-white">Danica</h4>
                                <div className="flex text-brand-yellow gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-current" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-brand-yellow">
                <div className="container-custom text-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-6">
                        Start Your Journey with Peter Today
                    </h2>
                    <p className="text-xl text-brand-black/80 max-w-2xl mx-auto mb-10 font-medium">
                        If you are looking for a professional driving instructor who puts you first, Peter is the instructor you need.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact">
                            <Button className="w-full sm:w-auto bg-brand-black text-white px-10 py-6 text-lg rounded-full hover:bg-brand-black/90 shadow-xl transition-transform hover:-translate-y-1">
                                Book a Lesson
                            </Button>
                        </Link>
                        <Link href="/services-pricing">
                            <Button variant="outline" className="w-full sm:w-auto border-2 border-brand-black text-brand-black px-10 py-6 text-lg rounded-full hover:bg-brand-black hover:text-white transition-all">
                                View Packages
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

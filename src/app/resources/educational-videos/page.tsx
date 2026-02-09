"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { PlayCircle, Video } from "lucide-react";

const videos = [
    {
        title: "Lesson 1: The Basics – Learning to Drive",
        description: "This lesson covers the fundamental practices every learner driver should follow before driving for the first time and every time thereafter. Topics include correct hand positioning on the steering wheel, proper seating posture, leg positioning for the pedals, and whether resting your elbow on the window is safe. It also explains how to correctly adjust the rearview and side mirrors. Following these steps will improve comfort and significantly enhance road safety.",
        videoId: "2367uppsXoI"
    },
    {
        title: "Lesson 2: The Basics – Seatbelt Adjustment",
        description: "Seatbelts are proven to reduce injury and save lives, but only when worn correctly. A poorly adjusted seatbelt can be almost as ineffective as not wearing one at all. This video demonstrates how to properly adjust a seatbelt based on your height and body type to ensure maximum protection during sudden braking or collisions. These principles apply every time you drive, not just during driving lessons in Brisbane.",
        videoId: "TzfzYvB6bsA"
    },
    {
        title: "Lesson 3: The Basics – Adjusting the Car’s Mirrors",
        description: "This video explains the importance and correct method of adjusting both side and rearview mirrors. Properly positioned mirrors provide the widest possible field of view, reduce blind spots, and help you stay aware of surrounding traffic while remaining comfortably seated. Developing the habit of adjusting mirrors before driving is a key safety skill. Accredited instructors will guide learners through a short activity to help achieve optimal mirror positioning.",
        videoId: "SgF1BSfiw0Y"
    },
    {
        title: "Lesson 4: The Basics – Understanding the Car’s Controls",
        description: "For first-time learners, a car’s dashboard and controls can feel overwhelming. To drive safely and confidently, it’s essential to understand every control instinctively. This lesson introduces a simple activity that can be completed with an instructor, friend, or family member to become familiar with dashboard functions. This activity should always be done with the ignition turned off and under proper supervision.",
        videoId: "ZyMtjKxK8i0"
    },
    {
        title: "Lesson 5: The Basics – Residential Scanning and Hazard Detection",
        description: "Effective hazard detection and environmental scanning are among the most critical defensive driving skills. While these skills improve with experience, there are techniques learners can apply from the very beginning. This video highlights common residential hazards and explains what instructors focus on when teaching learners to drive safely and responsibly in Brisbane.",
        videoId: "2qDywprEaLw"
    }
];

export default function EducationalVideosPage() {
    return (
        <main className="bg-white">
            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-brand-yellow px-4 py-2 rounded-full mb-6 border border-white/20">
                        <Video className="w-5 h-5 fill-current" />
                        <span className="font-bold uppercase tracking-wider text-sm">Video Series</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Learning to Drive <span className="text-brand-yellow">in Brisbane</span>
                    </h1>
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-gray-300 font-light leading-relaxed">
                        <p>
                            There is no better way to begin learning to drive than by mastering the fundamentals. Driving is not only about comfort—it is about safety.
                        </p>
                        <p>
                            MyLife Driving School has created this video series to guide learners through the essential steps of becoming a confident and safe driver.
                        </p>
                    </div>
                </div>
            </section>

            {/* Videos List */}
            <section className="py-20">
                <div className="container-custom">
                    <div className="space-y-24 max-w-5xl mx-auto">
                        {videos.map((video, index) => (
                            <div key={index} className="flex flex-col gap-8">
                                <div className="space-y-4 text-center md:text-left">
                                    <h2 className="text-3xl font-bold font-heading text-brand-black">{video.title}</h2>
                                    <p className="text-lg text-gray-600 leading-relaxed">
                                        {video.description}
                                    </p>
                                </div>
                                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-100 bg-gray-50">
                                    <iframe
                                        className="absolute inset-0 w-full h-full"
                                        src={`https://www.youtube.com/embed/${video.videoId}`}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-50 border-t border-gray-100">
                <div className="container-custom text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold font-heading text-brand-black mb-6">
                        Ready to put these skills into practice?
                    </h2>
                    <p className="text-xl text-gray-600 mb-10">
                        Book a lesson with one of our accredited instructors today and start your journey to becoming a safe, confident driver.
                    </p>
                    <Link href="/contact">
                        <Button className="bg-brand-black text-white px-10 py-6 text-lg rounded-full hover:bg-brand-black/90 shadow-xl transition-transform hover:-translate-y-1">
                            Book Your First Lesson
                        </Button>
                    </Link>
                </div>
            </section>
        </main>
    );
}

"use client";

import { Button } from "@/components/ui/Button";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function Hero() {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const handleSearch = () => {
        if (searchQuery.trim()) {
            router.push(`/locations?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            router.push("/locations");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Decor - Subtle & Soft */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />

            <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
                {/* Content - Clarity First */}
                <div className="space-y-8 animate-fade-in-up">
                    {/* Status Badge: Green = Open/Success */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 text-status-green text-sm font-bold tracking-wide border border-green-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-status-green animate-pulse" />
                        YOUR LOCAL DRIVING SCHOOL!
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-brand-black leading-[1.1]">
                        Affordable Drive Lessons <br />
                        <span className="relative inline-block">
                            in Brisbane
                            {/* Yellow Underline - Action/Confidence */}
                            <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-yellow" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 max-w-lg leading-relaxed font-body">
                        <span className="font-bold text-brand-black block mb-2">LEARN TO DRIVE today!</span>
                        Positive culture promoting positive learning experience!
                    </p>

                    {/* Suburb Search - Focus */}
                    <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-100 flex flex-col sm:flex-row gap-2 max-w-lg transition-transform hover:-translate-y-1 duration-300">
                        <div className="relative flex-1">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Enter your suburb..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="w-full pl-12 pr-4 py-4 rounded-lg outline-none text-brand-black placeholder:text-gray-400 font-medium"
                            />
                        </div>
                        <Button size="lg" className="shadow-md" onClick={handleSearch}>
                            Find Instructor
                        </Button>
                    </div>

                    <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
                        <span className="text-green-600 font-bold">✓</span> 98% Pass Rate
                        <span className="mx-2 text-gray-300">|</span>
                        <span className="text-green-600 font-bold">✓</span> Late Model Cars
                    </p>
                </div>

                {/* Image - Natural & Friendly */}
                <div className="relative lg:h-[600px] flex items-center justify-center">
                    {/* Main Image Frame */}
                    <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl skew-y-1 hover:skew-y-0 transition-all duration-500 ease-soft">
                        {/* Placeholder for "Real Student, Natural Lighting" */}
                        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            <span className="relative text-white font-bold text-lg drop-shadow-md">Confident Student</span>
                        </div>
                    </div>

                    {/* Floating "L" Plate Badge - The Spirit */}
                    <div className="absolute bottom-10 -left-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow border border-gray-50">
                        <div className="bg-brand-yellow w-12 h-12 rounded-lg flex items-center justify-center text-brand-black font-bold text-2xl">
                            L
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Ready to Drive?</p>
                            <p className="text-brand-black font-bold">Book your first lesson</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

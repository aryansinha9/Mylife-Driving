"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Star, AlertCircle, Gift, Info } from "lucide-react";

export default function ServicesPricingPage() {
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Fees and <span className="text-brand-yellow">Packages!</span>
                    </h1>
                    <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-300 font-light leading-relaxed">
                        <p>
                            Feeling nervous about an upcoming driving licence test? Haven’t taken your car out in a while? Moving from another country with different road rules? Don’t worry—we’ve got you covered.
                        </p>
                        <p>
                            Our patient, experienced, and caring driving instructors will guide you through real-world driving situations, helping you become a confident and responsible driver. Whether you need a quick refresher or full driving experience, we offer flexible packages and fee structures to suit your needs.
                        </p>
                    </div>
                </div>
            </section>

            {/* Refresher Lessons */}
            <section className="py-20">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-brand-black">Refresher Lessons</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            If you only need a refresher course or are an international student learning local traffic rules, these lessons help you brush up your knowledge.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Spark */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-2">SPARK LESSON</h3>
                            <p className="text-gray-500 mb-6">One Hour Lesson</p>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-xl font-bold">$</span>
                                <span className="text-5xl font-bold font-heading">75</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {["Automatic Cars", "Dual Controls", "Fully Insured", "Holistic Approach", "Free L & P Plates", "High Pass Rates"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                                        <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact"><Button className="w-full bg-brand-black text-white hover:bg-brand-black/90">Book Now</Button></Link>
                        </div>

                        {/* Ignition - Popular */}
                        <div className="bg-brand-black text-white p-8 rounded-2xl border-4 border-brand-yellow shadow-xl transform md:scale-105 relative z-10">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-yellow text-brand-black font-bold px-4 py-1 rounded-full text-sm uppercase tracking-wider">
                                Popular
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-brand-yellow mb-2">IGNITION LESSON</h3>
                            <p className="text-gray-400 mb-6">90 Minute Lesson</p>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-xl font-bold">$</span>
                                <span className="text-5xl font-bold font-heading">95</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {["Automatic Cars", "Dual Controls", "Fully Insured", "Holistic Approach", "Free L & P Plates", "High Pass Rates"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-200">
                                        <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact"><Button className="w-full bg-brand-yellow text-brand-black hover:bg-brand-yellow/90 font-bold">Book Now</Button></Link>
                        </div>

                        {/* Cruise */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-2">CRUISE LESSON</h3>
                            <p className="text-gray-500 mb-6">Two Hour Lesson</p>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-xl font-bold">$</span>
                                <span className="text-5xl font-bold font-heading">140</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {["Automatic Cars", "Dual Controls", "Fully Insured", "Holistic Approach", "Free L & P Plates", "High Pass Rates"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                                        <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact"><Button className="w-full bg-brand-black text-white hover:bg-brand-black/90">Book Now</Button></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Packages Section */}
            <section className="py-20 bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-brand-black">Choose Your Driving Lesson Plan</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                            If you are a beginner learning from scratch, these packages offer a complete experience—from understanding car controls to confidently driving on Brisbane’s busiest streets.
                        </p>

                        {/* Info Boxes */}
                        <div className="flex flex-col md:flex-row justify-center gap-6 max-w-4xl mx-auto">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-left flex items-start gap-4">
                                <div className="bg-brand-yellow/10 p-3 rounded-full shrink-0">
                                    <Gift className="w-6 h-6 text-brand-yellow" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-black mb-1">Purchasing Gift Cards</h4>
                                    <p className="text-sm text-gray-600">These packages make excellent gifts providing a lifelong skill and independence.</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-left flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-full shrink-0">
                                    <Info className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-black mb-1">Please Note</h4>
                                    <p className="text-sm text-gray-600">Queensland Transport fees not included. Packages are prepaid. Contact us before purchasing Test Package.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Turbo */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-2">TURBO</h3>
                            <p className="text-gray-500 mb-6">5 × 1 Hour Lessons</p>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-xl font-bold">$</span>
                                <span className="text-5xl font-bold font-heading">355</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                <li className="font-medium text-brand-black pb-2 border-b border-gray-100 mb-2">2 × 1 Hr + 2 × 1.5 Hr Lessons</li>
                                {["Private In-Car Instruction", "Full Driving Theory", "Automatic Cars", "Dual Controls", "Fully Insured", "Holistic Approach", "Free L & P Plates", "High Pass Rates"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                                        <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact"><Button className="w-full bg-brand-black text-white hover:bg-brand-black/90">Purchase</Button></Link>
                        </div>

                        {/* Nitro - Popular */}
                        <div className="bg-brand-black text-white p-8 rounded-2xl border-4 border-brand-yellow shadow-xl transform md:scale-105 relative z-10">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-yellow text-brand-black font-bold px-4 py-1 rounded-full text-sm uppercase tracking-wider">
                                Popular
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-brand-yellow mb-2">NITRO</h3>
                            <p className="text-gray-400 mb-6">10 × One Hour Lessons</p>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-xl font-bold">$</span>
                                <span className="text-5xl font-bold font-heading">700</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                <li className="font-bold text-white pb-2 border-b border-gray-700 mb-2">4 × 1 Hr + 4 × 1.5 Hr Lessons</li>
                                {["Private In-Car Instruction", "Full Driving Theory", "Automatic Cars", "Dual Controls", "Fully Insured", "Holistic Approach", "Free L & P Plates", "High Pass Rates"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-200">
                                        <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact"><Button className="w-full bg-brand-yellow text-brand-black hover:bg-brand-yellow/90 font-bold">Purchase</Button></Link>
                        </div>

                        {/* Test */}
                        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                            <h3 className="text-2xl font-bold font-heading text-brand-black mb-2">TEST</h3>
                            <p className="text-gray-500 mb-6">Driving Test Package</p>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-xl font-bold">$</span>
                                <span className="text-5xl font-bold font-heading">200</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {["Automatic Car", "Pick-Up", "Drop-Off", "Fully Insured", "One Hour Lesson", "Car Rental", "High Pass Rates", "Free P Plates"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                                        <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact"><Button className="w-full bg-brand-black text-white hover:bg-brand-black/90">Purchase</Button></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Referral & Video */}
            <section className="py-20 bg-gray-100 text-brand-black border-t border-gray-200">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-brand-yellow/20 text-brand-black px-4 py-2 rounded-full mb-6 border border-brand-yellow/40">
                                <Star className="w-5 h-5 fill-current text-brand-black" />
                                <span className="font-bold uppercase tracking-wider text-sm">Referral Program</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
                                Earn <span className="text-brand-yellow-dark">$10 Off</span>
                            </h2>
                            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                                For every person you refer, earn $10 off your Road Test Package.
                            </p>
                            <p className="text-sm text-gray-500 mt-4 italic">
                                (Referred students must let us know that you referred them.)
                            </p>
                        </div>

                        {/* Video Embed */}
                        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/_COYK-qgW1E"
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

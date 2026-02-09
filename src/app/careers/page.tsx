"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Upload } from "lucide-react";

function CareersContent() {
    return (
        <main className="bg-white pt-32 pb-20">
            <div className="container-custom max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-brand-black">
                        CAREERS <span className="text-brand-yellow">WORK FOR MYLIFE DRIVING!</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Are you looking for a job as a driving instructor? Do you think you have what it takes to work for MyLife Driving School? Apply here!
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 mb-20 items-start">
                    {/* Text Content */}
                    <div className="space-y-8 text-gray-600">
                        <section>
                            <p className="text-lg leading-relaxed mb-6">
                                MyLife Driving School is looking for friendly and experienced driving instructors to support their students through the learning process. There are certain qualities we are looking for in our staff that you should have if you want to apply! Here they are:
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "A friendly personality to provide support and empathy to beginners",
                                    "Dedication to ensure that every pupil comes out as competent, safe drivers",
                                    "Knowledge to instill great driving habits into the future generation of drivers"
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-3 items-start">
                                        <CheckCircle2 className="w-6 h-6 text-brand-yellow shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="bg-brand-yellow/10 p-6 rounded-2xl border border-brand-yellow/20">
                            <p className="font-medium text-brand-black mb-4">
                                If you think you have the qualities above, we would love to hear from you! With hundreds of students coming in every week, we need competent instructors to teach manual and automatic driving on a full-time or part-time basis.
                            </p>
                            <p className="text-sm">
                                You will need to answer the following questions in the application:
                            </p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li>Are you a Queensland transport registered driver instructor?</li>
                                <li>Do you have a blue card?</li>
                                <li>Do you have a completed CV?</li>
                                <li>Do you teach Manual and/or Automatic?</li>
                                <li>Are you registered with Keys2Drive?</li>
                            </ul>
                        </section>
                    </div>

                    {/* Application Form */}
                    <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold font-heading text-brand-black">Apply Now</h3>
                            <p className="text-gray-500">Fill out the questionnaire below</p>
                        </div>

                        <form className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-sm font-bold text-gray-700">First Name <span className="text-red-500">*</span></label>
                                    <input type="text" id="firstName" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-sm font-bold text-gray-700">Last Name <span className="text-red-500">*</span></label>
                                    <input type="text" id="lastName" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="address" className="text-sm font-bold text-gray-700">Address <span className="text-red-500">*</span></label>
                                <input type="text" id="address" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-bold text-gray-700">Phone <span className="text-red-500">*</span></label>
                                    <input type="tel" id="phone" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-bold text-gray-700">Email <span className="text-red-500">*</span></label>
                                    <input type="email" id="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="instructorLicence" className="text-sm font-bold text-gray-700">Instructor Licence Number</label>
                                <input type="text" id="instructorLicence" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="transmission" className="text-sm font-bold text-gray-700">Transmission Type</label>
                                    <select id="transmission" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all bg-white">
                                        <option value="Manual">Manual</option>
                                        <option value="Automatic">Automatic</option>
                                        <option value="Both">Both</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="experience" className="text-sm font-bold text-gray-700">Years of Experience</label>
                                    <input type="number" id="experience" min="0" defaultValue="1" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="blueCard" className="text-sm font-bold text-gray-700">Working with kids blue card number:</label>
                                <input type="text" id="blueCard" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="coverLetter" className="text-sm font-bold text-gray-700">Cover Letter</label>
                                <textarea id="coverLetter" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 focus:border-transparent transition-all resize-none"></textarea>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Please upload your CV/ Resume*</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer group">
                                    <input type="file" id="cv" className="hidden" accept=".pdf,.doc,.docx" />
                                    <label htmlFor="cv" className="cursor-pointer flex flex-col items-center justify-center gap-2">
                                        <Upload className="w-8 h-8 text-gray-400 group-hover:text-brand-yellow transition-colors" />
                                        <span className="text-sm text-gray-500 group-hover:text-gray-700 font-medium">Click to upload or drag and drop</span>
                                        <span className="text-xs text-gray-400">PDF, DOC, DOCX up to 10MB</span>
                                    </label>
                                </div>
                            </div>

                            <Button type="submit" className="w-full text-lg py-6 mt-4">
                                Apply Now
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function CareersPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CareersContent />
        </Suspense>
    );
}

"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, UserCheck, AlertTriangle, Eye, Activity, Ban, Gauge, Car, CheckSquare } from "lucide-react";

export default function SafeDrivingTipsPage() {
    return (
        <main className="bg-white">
            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-brand-yellow px-4 py-2 rounded-full mb-6 border border-white/20">
                        <ShieldCheck className="w-5 h-5 fill-current" />
                        <span className="font-bold uppercase tracking-wider text-sm">Satisfaction Guaranteed</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Safe Driving <span className="text-brand-yellow">Tips</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 font-light">
                        100% Customer Satisfaction Guaranteed
                    </p>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-16 border-b border-gray-100">
                <div className="container-custom max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed text-center">
                    <p className="mb-6">
                        Parents play a vital role in helping teens and new drivers develop safe driving habits that last a lifetime. As your partner in this journey, MyLife Driving School shares the following safe driving tips to support both new drivers and the parents or supervisors guiding them.
                    </p>
                    <p>
                        We hope these tips are valuable not only when coaching your learner driver, but also for your own driving—because parents are a learner’s most influential role model. Please feel free to share this information with other parents and supervisors of new drivers.
                    </p>
                </div>
            </section>

            {/* Tips Section */}
            <section className="py-20">
                <div className="container-custom max-w-4xl mx-auto space-y-16">

                    {/* Tip 1 */}
                    <TipItem
                        number="1"
                        title="Stay Alert"
                        icon={Eye}
                        content="Whether you are a learner or an experienced driver, staying alert and aware of your surroundings is essential. A smart decision made in a split second can prevent a serious collision."
                    />

                    {/* Tip 2 */}
                    <TipItem
                        number="2"
                        title="Be Aware of Your Surroundings"
                        icon={Activity}
                        content="Many accidents occur when drivers focus only on the vehicle directly in front of them. Always be mindful of the entire driving environment, including nearby vehicles, pedestrians, and road conditions, to help prevent accidents before they happen."
                    />

                    {/* Tip 3 */}
                    <TipItem
                        number="3"
                        title="Drive with Confidence, Not Fear"
                        icon={UserCheck}
                        content="It’s natural for learners to feel nervous, especially in challenging driving situations. Building skills through practice and experience will help replace fear with confidence and logical decision-making."
                    />

                    {/* Tip 4 */}
                    <TipItem
                        number="4"
                        title="Safety Comes First"
                        icon={ShieldCheck}
                        content="Seatbelts significantly reduce the impact of a collision by distributing force across the body and reducing the risk of serious injury, including neck injuries. Without a seatbelt—or in vehicles without airbags—even a crash at 29 km/h can be fatal."
                    />

                    {/* Tip 5 */}
                    <TipItem
                        number="5"
                        title="Minimise Distractions"
                        icon={Ban}
                        content="Avoid using your mobile phone, adjusting the radio, or engaging in other distractions while driving. Keep your focus on the road and maintain full control of the vehicle. Looking ahead for potential hazards helps ensure they don’t catch you by surprise."
                    />

                    {/* Tip 6 */}
                    <TipItem
                        number="6"
                        title="Expect the Unexpected"
                        icon={AlertTriangle}
                        content="Understanding your surroundings and anticipating potential hazards allows you to react early and avoid dangerous situations before they escalate."
                    />

                    {/* Tip 7 */}
                    <TipItem
                        number="7"
                        title="Don’t Drive When You’re Tired"
                        icon={Activity}
                        content="Fatigue significantly affects concentration and reaction time. If you feel drowsy, pull over safely or allow someone else to take over driving."
                    />

                    {/* Tip 8 */}
                    <TipItem
                        number="8"
                        title="Never Drink or Drive"
                        icon={Ban}
                        content="Alcohol, drugs, and certain medications can impair judgment and slow reaction times. Even a brief lapse in attention can have serious and life-changing consequences."
                    />

                    {/* Tip 9 */}
                    <TipItem
                        number="9"
                        title="Slow Down"
                        icon={Gauge}
                        content="Driving at a safe and reasonable speed gives you more time to react to unexpected situations. Defensive driving is one of the most effective ways to stay safe on the road."
                    />

                    {/* Tip 10 */}
                    <TipItem
                        number="10"
                        title="Drive Smoothly and Know Your Limits"
                        icon={Car}
                        content="Use the steering wheel, accelerator, and brakes smoothly, avoiding sudden or jerky movements. Stay alert and be realistic about your abilities—becoming an expert driver takes time, even after advanced driving lessons."
                    />

                    {/* Tip 11 */}
                    <TipItem
                        number="11"
                        title="Check Your Blind Spots"
                        icon={CheckSquare}
                        content="Before pulling away from the curb or changing lanes, always check your blind spots by looking over your shoulder. Ensure your mirrors are correctly adjusted so you have clear visibility of adjacent lanes."
                    />

                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-brand-yellow">
                <div className="container-custom text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-6">
                        Start Your Journey with MyLife
                    </h2>
                    <p className="text-xl text-brand-black/80 mb-10 font-medium">
                        Ready to learn safe driving habits for life? Check out our lesson packages today.
                    </p>
                    <Link href="/services-pricing">
                        <Button className="bg-brand-black text-white px-12 py-6 text-lg rounded-full hover:bg-brand-black/90 shadow-xl transition-transform hover:-translate-y-1">
                            Let’s Go Driving
                        </Button>
                    </Link>
                </div>
            </section>
        </main>
    );
}

function TipItem({ number, title, content, icon: Icon }: { number: string, title: string, content: string, icon: any }) {
    return (
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start group">
            <div className="shrink-0 w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-brand-black group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-colors duration-300 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider opacity-50">Tip</span>
                <span className="text-2xl font-bold font-heading">{number}</span>
            </div>
            <div className="space-y-3">
                <h3 className="text-2xl font-bold font-heading text-brand-black flex items-center gap-3">
                    {title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                    {content}
                </p>
            </div>
        </div>
    )
}

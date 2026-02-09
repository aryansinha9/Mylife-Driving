import { ArrowRight, Car, GraduationCap, Award, Gauge } from "lucide-react";
import Link from "next/link";

const services = [
    {
        title: "Automatic Driving Lessons",
        desc: "Say hello to freedom!",
        href: "/lessons",
        icon: Car // Use Lucide icons or placeholders
    },
    {
        title: "Brisbane Learner Drivers",
        desc: "Learn how to be a safe driver for life and open a world of new opportunities!",
        href: "/learner-drivers",
        icon: GraduationCap
    },
    {
        title: "Brisbane Driving Test",
        desc: "Lets get you on the road. Gain your confidence and experience to pass your driving test first go!",
        href: "/driving-test",
        icon: Award
    },
    {
        title: "Advanced Driver Course",
        desc: "Fine-tune your road skills. Are you ready to take your driving to the next level?",
        href: "/advanced-course",
        icon: GraduationCap // Reusing for now or find better match
    }
];

export function ServiceLinks() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container-custom">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, i) => (
                        <Link
                            key={i}
                            href={service.href}
                            className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-start h-full"
                        >
                            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-yellow transition-colors duration-300">
                                <service.icon className="w-6 h-6 text-brand-yellow group-hover:text-brand-black transition-colors" />
                            </div>

                            <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-brand-yellow transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                                {service.desc}
                            </p>

                            <div className="flex items-center gap-2 text-sm font-bold text-brand-black mt-auto group-hover:translate-x-1 transition-transform">
                                Read More <ArrowRight className="w-4 h-4" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

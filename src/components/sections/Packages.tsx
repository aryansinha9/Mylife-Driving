import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

const packages = [
    {
        name: "SPARK LESSON",
        subtitle: "One Hour Lesson",
        price: "75",
        features: [
            "Automatic Cars",
            "Dual Controls",
            "Fully Insured",
            "Holistic Approach",
            "Free L&P Plates",
            "1.5 and 2 Hour Available",
        ],
        highlight: false,
    },
    {
        name: "NITRO",
        subtitle: "10 x One Hour Lessons",
        price: "700",
        features: [
            "4 x 1Hr + 4 x 1.5Hr Lessons", // Copied exactly from user request (even though math is interesting, user said "10 x One Hour" title but "4x1 + 4x1.5" feature. 4 + 6 = 10 hrs total. It matches.)
            "Afterpay Available",
            "Save $100",
            "Automatic Cars",
            "Dual Controls",
            "Free L&P Plates",
        ],
        highlight: true,
        tag: "Popular",
    },
    {
        name: "TEST",
        subtitle: "Driving Test Package",
        price: "200",
        features: [
            "Automatic Cars",
            "Pick Up",
            "Drop Off",
            "Fully Insured",
            "One Hour Warm Up Lesson",
            "Car Rental",
        ],
        highlight: false,
    },
];

export function Packages() {
    return (
        <section className="py-20 bg-brand-black text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />

            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Popular Packages</h2>
                    <p className="text-gray-400">The first 10 lessons with an accredited instructor is equal to 30 hours in your logbook!</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                    {packages.map((pkg, i) => (
                        <div
                            key={i}
                            className={`relative rounded-2xl p-8 transition-transform hover:-translate-y-2 duration-300 ${pkg.highlight
                                    ? "bg-brand-yellow text-brand-black shadow-xl scale-105 z-10"
                                    : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                                }`}
                        >
                            {pkg.tag && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-status-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                                    {pkg.tag}
                                </div>
                            )}

                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-bold font-heading mb-2">{pkg.name}</h3>
                                <p className={`text-sm font-medium mb-6 ${pkg.highlight ? "text-brand-black/80" : "text-gray-400"}`}>
                                    {pkg.subtitle}
                                </p>
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-xl font-bold">$</span>
                                    <span className="text-5xl font-bold font-heading">{pkg.price}</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {pkg.features.map((feature, j) => (
                                    <li key={j} className="flex items-center gap-3 text-sm font-medium">
                                        <CheckCircle2 className={`w-5 h-5 shrink-0 ${pkg.highlight ? "text-brand-black" : "text-brand-yellow"}`} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full ${pkg.highlight
                                        ? "bg-brand-black text-white hover:bg-brand-black/90"
                                        : "bg-brand-yellow text-brand-black hover:bg-brand-yellow/90"
                                    }`}
                            >
                                Book Now
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

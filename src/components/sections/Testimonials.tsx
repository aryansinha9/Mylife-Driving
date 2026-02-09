import { Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const testimonials = [
    {
        name: "Hannah",
        text: "Our daughter had a fantastic experience under Peter’s instruction. She learned everything she needed and more in a relaxed and positive environment."
    },
    {
        name: "John",
        text: "The Best driving school in Brisbane, Peter is so wonderful at what he does, and was able to help me overcome a lot of challenges in my driving."
    },
    {
        name: "Merlin",
        text: "Brilliant instructor! Peter is calm and his teaching methods are very effective. He makes the whole learning process of driving, enjoyable."
    }
];

export function Testimonials() {
    return (
        <section className="py-24 bg-white">
            <div className="container-custom">
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-16">
                    What our happy students say
                </h2>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-gray-50 p-8 rounded-2xl flex flex-col h-full border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                            <p className="text-lg text-gray-700 italic mb-8 leading-relaxed">
                                "{t.text}"
                            </p>

                            <div className="mt-auto flex items-center gap-4">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-gray-100">
                                    <Image
                                        src={`/testimonials/${t.name}.jpeg`}
                                        alt={t.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <h4 className="font-bold font-heading text-lg leading-tight">{t.name}</h4>
                                    <div className="flex gap-0.5 mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/testimonials">
                        <Button variant="outline" className="rounded-full px-8 border-2 border-brand-black text-brand-black hover:bg-brand-black hover:text-white font-bold group">
                            View All Testimonials
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}

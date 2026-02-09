import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function AutomaticDrivingLessons() {
    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-brand-black uppercase">
                        Automatic Driving Lessons
                    </h2>
                    <p className="text-gray-600 text-lg">Say hello to freedom!</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                    {/* Column 1: Learner */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="relative w-48 h-48 mb-8 transition-transform duration-300 group-hover:scale-105">
                            <Image
                                src="/l-plate.png"
                                alt="L Plate"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h3 className="text-2xl font-bold font-heading mb-4 uppercase">
                            Brisbane Learner Drivers
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-xs mx-auto text-sm leading-relaxed">
                            Learn how to be a safe driver for life and open a world of new opportunities!
                        </p>
                        <div className="relative group/btn">
                            <div className="absolute -inset-0.5 rounded-full opacity-0 group-hover/btn:opacity-100 blur transition duration-500"
                                style={{
                                    background: "linear-gradient(to right, #FBBC04 0%, #FBBC04 33.33%, #FF0000 33.33%, #FF0000 66.66%, #00FF00 66.66%, #00FF00 100%)"
                                }}
                            ></div>
                            <Button className="relative w-full rounded-full bg-brand-black text-white hover:bg-brand-black px-8 py-6 text-sm font-bold border-2 border-transparent bg-clip-padding">
                                See Driving Lessons
                            </Button>
                        </div>
                    </div>

                    {/* Column 2: Driving Test */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="relative w-48 h-48 mb-8 transition-transform duration-300 group-hover:scale-105">
                            <Image
                                src="/red-p-plate.png"
                                alt="Red P Plate"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h3 className="text-2xl font-bold font-heading mb-4 uppercase">
                            Brisbane Driving Test
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-xs mx-auto text-sm leading-relaxed">
                            Lets get you on the road. Gain your confidence and experience to pass your driving test first go!
                        </p>
                        <div className="relative group/btn">
                            <div className="absolute -inset-0.5 rounded-full opacity-0 group-hover/btn:opacity-100 blur transition duration-500"
                                style={{
                                    background: "linear-gradient(to right, #FBBC04 0%, #FBBC04 33.33%, #FF0000 33.33%, #FF0000 66.66%, #00FF00 66.66%, #00FF00 100%)"
                                }}
                            ></div>
                            <Button className="relative w-full rounded-full bg-brand-black text-white hover:bg-brand-black px-8 py-6 text-sm font-bold border-2 border-transparent bg-clip-padding">
                                See Test Package
                            </Button>
                        </div>
                    </div>

                    {/* Column 3: Advanced Course */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="relative w-48 h-48 mb-8 transition-transform duration-300 group-hover:scale-105">
                            <Image
                                src="/green-p-plate.png"
                                alt="Green P Plate"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h3 className="text-2xl font-bold font-heading mb-4 uppercase">
                            Advanced Driver Course
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-xs mx-auto text-sm leading-relaxed">
                            Fine-tune your road skills. Are you ready to take your driving to the next level?
                        </p>
                        <div className="relative group/btn">
                            <div className="absolute -inset-0.5 rounded-full opacity-0 group-hover/btn:opacity-100 blur transition duration-500"
                                style={{
                                    background: "linear-gradient(to right, #FBBC04 0%, #FBBC04 33.33%, #FF0000 33.33%, #FF0000 66.66%, #00FF00 66.66%, #00FF00 100%)"
                                }}
                            ></div>
                            <Button className="relative w-full rounded-full bg-brand-black text-white hover:bg-brand-black px-8 py-6 text-sm font-bold border-2 border-transparent bg-clip-padding">
                                See Driving Courses
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

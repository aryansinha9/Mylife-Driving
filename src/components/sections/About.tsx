import { Button } from "@/components/ui/Button";

export function About() {
    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Video Content */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/oE6TVr2TBxU"
                            title="MyLife Driving School"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>

                    {/* Text Content */}
                    <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-body">
                        <p>
                            Are you ready to start learning to drive? Sick of catching overcrowded trains and waiting for buses that never come? You're in safe hands. Let's start your ENGINES! The freedom and independence of having your drivers license in your hand are unparalleled. Imagine all the road trips, late-night Macca runs, and all the fun memories you can create once you know how to drive. And that ever-so-sweet feeling of being able to go wherever you want, whenever you want. Makes you want to get behind the wheel immediately, right?
                        </p>
                        <p>
                            Tired of your parents yelling down the street as you drive? Have road anxiety and need a holistic approach to driving? Don’t worry we have your back! We use a low-stress approach towards teaching our students safe, responsible behind-the-wheel fun defensive driver improvement techniques that will keep them confident and safe on the road.
                        </p>
                        <p className="font-medium text-brand-black text-xl">
                            MyLife is the go-to driving school for teens and adults in Brisbane. We support a culture of positive feedback and friendliness between the students and the trainers. You can leave road anxiety out your car’s door because our calm and experienced driving instructors will be there to guide you every step of the way.
                        </p>
                    </div>
                </div>
            </div>
        </section >
    );
}

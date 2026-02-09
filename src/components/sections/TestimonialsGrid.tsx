import { Star } from "lucide-react";
import Image from "next/image";

const allTestimonials = [
    {
        name: "Merlin",
        text: "Brilliant instructor! Peter is calm and his teaching methods are very effective. He makes the whole learning process of driving, enjoyable. Highly recommend Peter’s driving school and you will not be disappointed as he is an exceptional teacher and he will put a nervous first time driver at ease and teach safe driving skills for life!"
    },
    {
        name: "Oscar",
        text: "Mylife driving school, has made me more confident and my driving more comfortable and smooth. I can easily drive now without fear and hesitation from A to B with the help of Peter's teachings. Amidst hectic schedules, timings and the pandemic lurking, Peter made it happen. The driving school will help you feel at ease behind the wheels and make it possible for anyone who aims to learn driving achievable. Thank you Peter!!"
    },
    {
        name: "Sunshine",
        text: "Peter is an excellent driving instructor, I really learned a lot from the lessons we had. He is a very skilfull and effective teacher. Highly recommended to those who would like to learn how to drive in Australia. Thank you Peter =)"
    },
    {
        name: "Dustin",
        text: "MyLife Driving School well priced and a great Driving school, I went for my test today at Sherwood got 100% thanks to Pete (driving instructor). Would Recommend!"
    },
    {
        name: "Wilson",
        text: "I had a great experience with Mylife Driving School, Peter, the instructor, was informative and answered all my questions. Peter is kind, generous, and has a great sense of humour, I highly rate this service! 10/10."
    },
    {
        name: "Jossa",
        text: "Peter is a wonderful driving instructor. Very calm and collected. Easy to learn with very forgiving for any mistakes you make. Hearty and wholesome man. It has been an amazing experience to have been able to have been thought by someone such as himself. He really cheered my up when I failed the first time and drove me home. And helped to distract me while nervously awaiting the test I passed today!"
    },
    {
        name: "Sophia",
        text: "I 110% recommend Peter as a driving instructor for anyone learning to drive!!! He is patient, kind hearted and takes his time to make sure you achieve the best results!!! His humour is an added bonus for sure and really makes the lesson enjoyable!!!! Thank you Peter!!!!"
    },
    {
        name: "Tyler",
        text: "Very good learning experience. Peter is friendly, humorous and very helpful in my learning to drive. I think Peter's teaching is more structured than other instructors. This is very important. Thanks to Peter, I passed the test and got my driver license!!!"
    },
    {
        name: "Kat",
        text: "Peter is an amazing instructor. He is very patient and makes driving a fun experience which helps to ease the nerves. I have had other instructors in the past and Peter is by far the best. Would highly recommend!"
    },
    {
        name: "Maggie",
        text: "Peter is an amazing driving instructor, who is extremely kind and patient. With MyLife Driving School I went from being scared to drive, to feeling confident and competent behind the wheel. Peter makes you feel safe in the car, and ensures that you know everything you need to pass your driving test!"
    },
    {
        name: "Danica",
        text: "I just passed my driving test at Greenslopes Test Centre 1hr ago and it is all thanks to Peter! I had attended a different driving school 2 months ago but Mylife Driving School’s teaching methods are the most effective out of all. Peter is calm and yet humorous. He helps you build your confidence on the road. I recommend this driving school if you’re one like me who lacks the confidence and prefer a driving instructor that is calm and hence in return will help you feel calm while driving. Thanks again for the help, Peter!"
    },
    {
        name: "Jessa",
        text: "Peter is an AMMAAZIIINNGGGG instructor, highly recommend. Wouldn't have my licence today without his help! Thanks youuuu!!!"
    },
    {
        name: "Sid",
        text: "Great Instructor, super friendly and easy to get along with - Teaches well and makes sure to explain to do what you have to do and why - Preps you well if you are going for the driving test! Overall couldn’t be happier with these driving lessons and the instructor himself!"
    },
    {
        name: "Pratisha",
        text: "Peter is an amazing driving instructor. He is super chilled and keeps you at ease right from day 1 of the lesson. His lite humor makes the entire learning experience enjoyable, light while one tends to master the art of driving at the same time. I would definitely recommend him anytime.Thank you Peter for helping me secure my licence at first go."
    },
    {
        name: "Georgia",
        text: "I drove with Peter for 2 years, he is very patient, understanding and caters to all types of learners. He makes you feel comfortable and safe as well. I would high recommend Mylife Driving School."
    },
    {
        name: "Apa",
        text: "Thank u Peter helping me get my driving licence in a first attempt. One will really enjoy taking lessons with him because of his politeness, good and clear directions and his fun attitude. So definitely I recommend him for learning car lessons"
    },
    {
        name: "John",
        text: "The Best driving school in Brisbane, Peter is so wonderful at what he does, and was able to help me overcome a lot of challenges in my driving."
    },
    {
        name: "Hannah",
        text: "Our daughter had a fantastic experience under Peter’s instruction. She learned everything she needed and more in a relaxed and positive environment."
    },
    {
        name: "Tat G",
        text: "Peter is my favourite driving instructor out of any others! Highly recommended! I got my licence this week (first time try) so unfortunately won't need the service/lessons anymore. Thank you so much Peter for being awesome! I would prefer noone else (had several lessons with others but we're not great, from uninterested/lazy to hard to get along with/anxiety producing). Thank you Peter! A mature adult getting my licence for the first time I lacked that youthful confidence/energy . I finally 'nailed' this right of passage and hitting the road for more opportunity and access to things that were previously inaccessible to me. So cool!"
    }
];

export function TestimonialsGrid() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Student Success Stories</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Join hundreds of happy students who passed their test with MyLife Driving School.
                    </p>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {allTestimonials.map((t, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 break-inside-avoid hover:shadow-md transition-shadow">
                            <p className="text-gray-700 leading-relaxed mb-6">
                                "{t.text}"
                            </p>
                            <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                                {t.name === "Tat G" ? (
                                    <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center font-bold text-brand-black/70 shrink-0">
                                        TG
                                    </div>
                                ) : (
                                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-100">
                                        <Image
                                            src={`/testimonials/${t.name}.jpeg`}
                                            alt={t.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                <div>
                                    <h4 className="font-bold font-heading text-brand-black">{t.name}</h4>
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-3 h-3 fill-brand-yellow text-brand-yellow" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

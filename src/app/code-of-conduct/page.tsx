"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Download, ExternalLink } from "lucide-react";

function CodeOfConductContent() {
    return (
        <main className="bg-white pt-32 pb-20">
            <div className="container-custom max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-brand-black">
                        Code of <span className="text-brand-yellow">Conduct</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        For Accredited Driver Trainers (December 2015)
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none text-gray-600 space-y-12">

                    {/* Purpose */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Purpose of Code of Conduct
                        </h2>
                        <div className="space-y-4">
                            <p>
                                This code applies to a person who has been granted driver trainer accreditation as a driver trainer under Part 2 of the Transport Operations (Road Use Management – Accreditation and Other Provisions) Regulation 2015.
                            </p>
                            <p>
                                The code sets the standard of conduct expected of accredited driver trainers in Queensland and can be made available to learner drivers and members of the public so that they know what behaviours to expect from accredited driver trainers.
                            </p>
                            <p>
                                Learner drivers and the general public have a reasonable expectation that a person being granted accreditation as a driver trainer will be a safe and competent driver, have a comprehensive knowledge of the road rules and model safe driving behaviours and professional conduct.
                            </p>
                            <p>
                                This code of conduct is made under section 19 of the Transport Operations (Road Use Management Accreditation and Other Provisions) Regulation 2015.
                            </p>
                            <p>
                                Under Schedule 1 of the Transport Operations (Road Use Management – Accreditation and Other Provisions) Regulation 2015, accredited driver trainers must comply with the code of conduct as a statutory condition of accreditation.
                            </p>
                            <p>
                                Contravention of a statutory condition of accreditation may result in the driver trainer or rider trainer accreditation being amended, suspended or cancelled.
                            </p>
                        </div>
                    </section>

                    {/* Definitions */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Definitions In This Code
                        </h2>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div><strong>Driving lesson</strong> means a period of time where teaching, training, or tuition is provided to a learner driver by an accredited driver trainer.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div><strong>Driver training</strong> means advice, demonstration, instruction or training for driving a motor vehicle.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div><strong>Learner</strong> means a person who is undertaking driver training and holds a driver licence authorising the person to learn to drive the class of motor vehicle for which the training is given.</div>
                            </li>
                        </ul>
                        <p className="mt-4 italic text-sm">
                            Refer Schedule 7 of the Transport Operations (Road Use Management Accreditation and Other Provisions) Regulation 2015.
                        </p>
                    </section>

                    {/* Legislative requirements */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Legislative Requirements
                        </h2>
                        <div className="space-y-4">
                            <p>
                                Under section 12 of the Transport Operations (Road use Management – Accreditation and Other Provisions) Regulation 2015, driver trainer accreditation is automatically suspended or cancelled if the driver trainer’s driver licence is suspended or cancelled.
                            </p>
                            <p>
                                It is an offence under section 28, for a driver trainer to continue to provide driver training while their driver licence is cancelled or suspended. Under section 37 of the Transport Operations (Road Use Management – Accreditation and Other Provisions) Regulation 2015, a rider trainer accreditation is automatically cancelled if their driver trainer accreditation is amended to no longer include class R motorbike or if their driver trainer accreditation is cancelled, suspended or surrendered.
                            </p>
                            <p>
                                Other requirements and offences are detailed in Part 2 of the Transport Operations (Road Use Management – Accreditation and Other Provisions) Regulation 2015 and in Schedule 1 Part 1.
                            </p>
                        </div>
                    </section>

                    {/* Privacy/abuse of power or information */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Privacy / Abuse of Power or Information
                        </h2>
                        <div className="space-y-4">
                            <p>
                                The driver trainer shall respect the privacy of learner drivers or former learner drivers and in particular, must not distribute or make use of any personal details of learner drivers or former learner drivers without their express consent.
                            </p>
                            <p>
                                This includes, for example, the inappropriate use of any other person’s licence details for the purpose of securing a driving test booking.
                            </p>
                            <p>
                                A driver trainer shall not provide false or misleading information to learner drivers, prospective learner drivers, family members, or guardian.
                            </p>
                            <p>
                                When verifying entries in learner driver log books, driver trainers shall provide true and correct information about the training they have provided.
                            </p>
                        </div>
                    </section>

                    {/* Conflict of Interest */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Conflict of Interest
                        </h2>
                        <p>
                            The driver trainer shall avoid any conflict between personal interests and official duties.
                        </p>
                    </section>

                    {/* Punctuality towards learner driver */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Punctuality Towards Learner Driver
                        </h2>
                        <div className="space-y-4">
                            <p>
                                A driver trainer shall arrange his or her affairs so as to ensure, as far as practicable, that an appointment with a learner driver for instruction or assessment is not delayed. Where a delay or cancellation is unavoidable the driver trainer shall endeavour to contact the learner driver to advise him or her of the extent of the delay.
                            </p>
                            <p>
                                Under these circumstances the driver trainer shall provide an opportunity for the learner to cancel the appointment and make other arrangements.
                            </p>
                        </div>
                    </section>

                    {/* Courtesy */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Courtesy
                        </h2>
                        <div className="space-y-4">
                            <p>
                                A driver trainer shall behave courteously towards any persons with whom he/she comes in contact when providing pre-licence driver training.
                            </p>
                            <p>
                                Such persons may include learner drivers, family members, guardian of the learner driver, or any TMR staff member.
                            </p>
                            <p>
                                A driver trainer shall present themselves in a professional manner, and demonstrate respect for a person’s individual rights.
                            </p>
                            <p>
                                While undertaking pre-licence driver training, driver trainers shall apply themselves solely to the task and not engage in other activities that are not associated with the delivery of training or assessment services.
                            </p>
                        </div>
                    </section>

                    {/* Behaviour */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Behaviour
                        </h2>
                        <p className="mb-4">
                            A driver trainer must not engage in unacceptable behaviour towards a learner driver, a family member or guardian, any TMR staff or other driver training industry members. Unacceptable behaviour includes:
                        </p>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>To intimidate, abuse, insult, make physical advances or threaten a person.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>To make offensive remarks, or publish defamatory material (including through social media) which may cause distress to others.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>To otherwise act in a manner to bring into disrepute TMR, the driver training industry or individual driver training industry members.</div>
                            </li>
                        </ul>
                    </section>

                    {/* Driver trainer presentation */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Driver Trainer Presentation
                        </h2>
                        <div className="space-y-4">
                            <p>
                                A driver trainer should dress in a neat, conservative and tidy manner.
                            </p>
                            <p>
                                The vehicle the driver trainer provides to give training must be clean, tidy and free of odours, and comply with section 29 of the Transport Operations (Road Use Management – Accreditation and Other Provisions) Regulation 2015.
                            </p>
                        </div>
                    </section>

                    {/* Mobile phones and other distractions */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Mobile Phones and Other Distractions
                        </h2>
                        <p className="mb-4">
                            Driver trainers must not cause themselves or the learner to be distracted, for example, by:
                        </p>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>The use of mobile phones</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Reading</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Smoking</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Eating</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Drinking during the course of giving instruction</div>
                            </li>
                        </ul>
                    </section>

                    {/* Third parties in training vehicle */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Third Parties in Training Vehicle
                        </h2>
                        <p>
                            A driver trainer shall not allow third parties in the training vehicle without first gaining advanced consent of the learner driver, family members or guardian.
                        </p>
                    </section>

                    {/* Lesson fees */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Lesson Fees
                        </h2>
                        <p>
                            A driver trainer shall inform the learner driver, family members or guardian, before or at the commencement of their first driving lesson of the fee/fee structure for the lesson, or package of lessons, and of any refund policy, cancellation policy, and of the acceptable methods of payment.
                        </p>
                    </section>

                    {/* Download Source */}
                    <section className="bg-gray-50 rounded-2xl p-8 border border-gray-100 mt-12 bg-white shadow-sm border-2 border-dashed border-gray-200">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="text-xl font-bold text-brand-black mb-2 flex items-center gap-2">
                                    <Download className="text-brand-yellow w-6 h-6" />
                                    Download Official PDF
                                </h3>
                                <p className="text-gray-500 text-sm">
                                    View the original Code of Conduct document from TMR Queensland.
                                </p>
                            </div>
                            <a
                                href="https://www.tmr.qld.gov.au/-/media/busind/accreditations/driverandridertrainers/Pdf_code_of_conduct_for_qld_accredited_driver_trainers.pdf?la=en"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button variant="outline" className="flex items-center gap-2">
                                    View PDF
                                    <ExternalLink className="w-4 h-4" />
                                </Button>
                            </a>
                        </div>
                    </section>

                </div>
            </div>
        </main>
    );
}

export default function CodeOfConductPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CodeOfConductContent />
        </Suspense>
    );
}

"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

function PrivacyContent() {
    return (
        <main className="bg-white pt-32 pb-20">
            <div className="container-custom max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-brand-black">
                        Privacy <span className="text-brand-yellow">Policy</span>
                    </h1>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none text-gray-600 space-y-12">

                    {/* What is Collected */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            What is Collected
                        </h2>
                        <div className="space-y-4">
                            <p>
                                My Life Driving School collects your personal information when you use the website and communicate by email or phone. This information can include your name, contact information, phone numbers and payment information.
                            </p>
                            <p>
                                We may also collect non-personal information such as usage as your IP address, browser version, operating system which may be released in anonymous form such as a report publishing our website usage trends.
                            </p>
                            <p>
                                Any credit card details are processed securely in a PCI compliant payment gateway using a secure HTTPS internet connection.
                            </p>
                            <p>
                                Like most websites, My Life Driving School uses cookies to store a user's website preferences. If you do not wish to have cookies placed on your computer, you should set your browser to refuse cookies before using our website, with the drawback that certain features will not function properly without the aid of cookies.
                            </p>
                        </div>
                    </section>

                    {/* How it is used */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            How it is used
                        </h2>
                        <div className="space-y-4">
                            <p>
                                The personal information that is collected to provide is for billing, identification, authentication, service improvement, research and website development.
                            </p>
                            <p>
                                My Life Driving School will not share your personal information to anyone except to provide the requested services, develop our products, protect our rights, assist with a lawful investigation, comply with the law, or to contact you.
                            </p>
                            <p>
                                Some third party service providers such as website hosts, payment service providers and backup service providers may have access to personal information held by us that a) need to know that information in order to process it on behalf of My Life Driving School or to provide services available at the My Life Driving School website and b) have agreed not to disclose it to others.
                            </p>
                            <p>
                                Aggregated non-personal data is collected by My Life Driving School may be shared with third parties in order to improve the My Life Driving School website.
                            </p>
                        </div>
                    </section>

                    {/* Social Media */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Social Media
                        </h2>
                        <p>
                            My Life Driving School may tag you in a photo on Social Media or include your Facebook profile photo if you leave a testimonial. You can request for photo to not be displayed or shared.
                        </p>
                    </section>

                    {/* Business Transfers */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Business Transfers
                        </h2>
                        <p>
                            If My Life Driving School was acquired, or in the unlikely event that it goes out of business or enters bankruptcy, user information would be one of the assets that is transferred or acquired by a third party. You acknowledge that such transfers may occur, and that any acquirer of My Life Driving School may continue to use your personal information as set forth in this policy.
                        </p>
                    </section>

                    {/* Privacy Policy Changes */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Privacy Policy Changes
                        </h2>
                        <p>
                            Although most changes are likely to be minor, My Life Driving School may change its Privacy Policy from time to time, and at My Life Driving School sole discretion. We encourage users to frequently check this page for any changes to its Privacy Policy. Your continued use of this site after any change in this Privacy Policy will constitute your acceptance of such change.
                        </p>
                    </section>

                    {/* Questions or complaints */}
                    <section className="bg-gray-50 rounded-2xl p-8 border border-gray-100 mt-12">
                        <h2 className="text-2xl font-bold text-brand-black mb-4">Questions or complaints</h2>
                        <p className="mb-6">
                            Your privacy is taken seriously. You can contact My Life Driving School anytime at hello@mylifedrivingschool.com.au with any questions or complaints regarding how your personal information is handled.
                        </p>
                        <a href="mailto:hello@mylifedrivingschool.com.au">
                            <Button variant="primary" className="w-full sm:w-auto">
                                hello@mylifedrivingschool.com.au
                            </Button>
                        </a>
                    </section>

                </div>
            </div>
        </main>
    );
}

export default function PrivacyPolicyPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PrivacyContent />
        </Suspense>
    );
}

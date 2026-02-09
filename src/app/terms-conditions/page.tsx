"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

function TermsContent() {
    return (
        <main className="bg-white pt-32 pb-20">
            <div className="container-custom max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-brand-black">
                        Terms of <span className="text-brand-yellow">Service</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Please read these terms and conditions carefully before using Our Service.
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none text-gray-600 space-y-12">

                    {/* Introduction */}
                    <section>
                        <p className="lead text-xl text-gray-700 font-medium">
                            By using this website ("Service") you are agreeing to be bound by the following terms and conditions ("Terms of Service") with My Life Driving School - ABN 91661393206.
                        </p>
                        <p className="mt-4">
                            My Life Driving School reserves the right to update and change the Terms of Service without notice.
                        </p>
                    </section>

                    {/* Account Terms */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Account Terms
                        </h2>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>This page contains the most current version of the Terms of Service.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You agree that My Life Driving School can send you booking reminders, relevant information and other marketing via phone, SMS and/or email. You can opt out of any marketing.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You are responsible for maintaining the security of your account and password. My Life Driving School cannot and will not be liable for any loss or damage from your failure to comply with this security obligation.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>By purchasing from My Life Driving School, you agree not to initiate any credit card chargeback, or dispute any payment made for services, products, digital goods, Vouchers or gift cards purchased, except in cases of proven fraud or unauthorized transactions. All disputes must be resolved directly with My Life Driving School.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You must not post or submit false information to the Service.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You must not use the Service for any illegal or unauthorised purpose. You must not use this Service to violate any laws in your jurisdiction, including but not limited to copyright laws.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You are responsible for all activity that occurs from your account.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Accounts registered by "bots" or other automated methods are not permitted and will be removed.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>My Life Driving School has the right to suspend or terminate your account, refuse any current or future use of the Service, or any other My Life Driving School service, for any reason.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Violation of any of the terms or general conditions may result in the termination of your Account.</div>
                            </li>
                        </ul>
                    </section>

                    {/* Cancellation Rates */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Cancellation Rates
                        </h2>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Less than 48 hours notice before the booking will forfeit the full booking fee.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>A cancellation does not automatically refund payment of products or services. Any amount not subject to the cancellation fee, is credited towards your account balance at My Life Driving School.</div>
                            </li>
                        </ul>
                    </section>

                    {/* Refund Policy */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Refund Policy
                        </h2>
                        <p>All refunds must be resolved directly with My Life Driving School.</p>
                    </section>

                    {/* Modifications to Services and Prices */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Modifications to Services and Prices
                        </h2>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>My Life Driving School reserves the right at any time and from time to time to modify or discontinue, temporarily or permanently, the Service (or any part thereof) with or without notice.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Prices of all Services are subject to change with or without notice.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>My Life Driving School shall not be liable to you or to any third party for any modification, price change, suspension or discontinuance of the Service.</div>
                            </li>
                        </ul>
                    </section>

                    {/* Vouchers */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Vouchers
                        </h2>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Vouchers are non-refundable and cannot be redeemed for cash.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Unused vouchers cannot be transferred between clients.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Vouchers are valid for 6 months from the date of purchase.</div>
                            </li>
                        </ul>
                    </section>

                    {/* Fees */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            Fees
                        </h2>
                        <ul className="list-none space-y-3">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Credit card security is implemented using secure SSL encryption on all transactions and processed using a secure, trusted, PCI compliant payment gateway and used by My Life Driving School for payment processing.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>All fees and transactions are in Australian Dollars.</div>
                            </li>
                        </ul>
                    </section>

                    {/* General Conditions */}
                    <section>
                        <h2 className="text-2xl font-bold text-brand-black mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-8 bg-brand-yellow rounded-full block"></span>
                            General Conditions
                        </h2>
                        <ul className="list-none space-y-3 text-sm leading-relaxed">
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Your use of this website is at your sole risk. The website is provided on an "as is" and "as available" basis.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the website, use of the website, or access to the website without the express written permission by My Life Driving School.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>Verbal, physical, written or other abuse (including threats of abuse or retribution) of any My Life Driving School customer, employee, member, staff, officer or external contractor will result in immediate account termination.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You must not transmit any worms or viruses or any code of a destructive nature.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You understand that My Life Driving School uses third party vendors and hosting partners to provide the necessary hardware, software, networking, storage, and related technology required to run.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>My Life Driving School does not warrant that (i) the website will meet your specific requirements, (ii) the website will be uninterrupted, timely, secure, or error-free, (iii) the results that may be obtained from the use of the website will be accurate or reliable, (iv) the quality of any products, websites, information, or other material purchased or obtained by you through the website will meet your expectations, and (v) any errors in the website will be corrected.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>You expressly understand and agree that My Life Driving School shall not be liable for any direct, indirect, incidental, special, consequential or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data or other intangible losses (even if My Life Driving School has been advised of the possibility of such damages), resulting from: (i) the use or the inability to use the website; (ii) the cost of procurement of substitute goods and services resulting from any goods, data, information or services purchased or obtained or messages received or transactions entered into through or from the website; (iii) unauthorised access to or alteration of your transmissions or data; (iv) statements or conduct of any third party on the website; (v) or any other matter relating to the website.</div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-brand-yellow font-bold">•</span>
                                <div>The failure of My Life Driving School to exercise or enforce any right or provision of the Terms of website shall not constitute a waiver of such right or provision.</div>
                            </li>
                        </ul>
                    </section>

                    {/* Questions */}
                    <section className="bg-gray-50 rounded-2xl p-8 border border-gray-100 mt-12">
                        <h2 className="text-2xl font-bold text-brand-black mb-4">Questions?</h2>
                        <p className="mb-6">Please send any questions or comments about these Terms of Service to:</p>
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

export default function TermsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <TermsContent />
        </Suspense>
    );
}

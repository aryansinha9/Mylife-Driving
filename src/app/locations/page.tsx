"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { MapPin, Search } from "lucide-react";
import { cn } from "@/lib/utils";

// Data Structure
type Suburb = string;
type Region = {
    name: string;
    suburbs: Suburb[];
};

const locations: Region[] = [
    {
        name: "Inner Brisbane City",
        suburbs: [
            "Bardon 4065", "Bowen Hills 4006", "Brisbane City 4000", "East Brisbane 4169",
            "Fortitude Valley 4006", "Herston 4006", "Highgate Hill 4101", "Kangaroo Point 4169",
            "Kelvin Grove 4059", "New Farm 4005", "Newstead 4006", "Paddington 4064",
            "Petrie Terrace 4000", "Red Hill 4059", "South Brisbane 4101", "Spring Hill 4000",
            "Teneriffe 4005", "West End 4101", "Woolloongabba 4102"
        ]
    },
    {
        name: "Brisbane Northern Suburbs",
        suburbs: [
            "Albion 4010", "Alderly", "Ascot", "Aspley", "Bald Hills", "Banyo", "Boondal",
            "Bracken Ridge", "Bridgeman Downs", "Brighton", "Carseldine", "Chermside",
            "Chermside West", "Clayfield", "Deagon", "Eagle Farm", "Everton Park",
            "Ferny Grove", "Fitzgibbon", "Gaythorne", "Geebung", "Grange", "Hendra",
            "Keperra", "Kalinga", "Kedron", "Lutwyche", "McDowall", "Mitchelton",
            "Myrtletown", "Newmarket", "Northgate", "Nudgee", "Nudgee Beach", "Nundah",
            "Pinkenba", "Sandgate", "Shorncliffe", "Stafford", "Stafford Heights",
            "Taigum", "Virginia", "Wavell Heights", "Wilston", "Windsor", "Wooloowin", "Zillmere"
        ]
    },
    {
        name: "Brisbane Southern Suburbs",
        suburbs: [
            "Acacia Ridge", "Algester", "Annerley", "Archerfield", "Burbank", "Calamvale",
            "Coopers Plains", "Darra", "Doolandella", "Drewvale", "Durack", "Dutton Park",
            "Eight Mile Plains", "Ellen Grove", "Fairfield", "Forest Lake", "Greenslopes",
            "Heathwood", "Holland Park", "Holland Park West", "Inala", "Karawatha",
            "Kuraby", "Larapinta", "MacGregor", "Mackenzie", "Mansfield", "Moorooka",
            "Mount Gravatt", "Mount Gravatt East", "Nathan", "Pallara", "Parkinson",
            "Richlands", "Robertson", "Rochdale", "Rocklea", "Runcorn", "Salisbury",
            "Seventeen Mile Rocks", "Sinnamon Park", "Stones Corner", "Stretton", "Sumner",
            "Sunnybank", "Sunnybank Hills", "Tarragindi", "Tennyson", "Upper Mount Gravatt",
            "Wacol", "Willawong", "Wishart", "Yeerongpilly", "Yeronga"
        ]
    },
    {
        name: "Brisbane Eastern Suburbs",
        suburbs: [
            "Balmoral", "Belmont", "Bulimba", "Camp Hill", "Cannon Hill", "Carina",
            "Carina Heights", "Carindale", "Chandler", "Coorparoo", "Gumdale", "Hawthorne",
            "Hemmant", "Lota", "Lytton", "Manly", "Manly West", "Morning Side", "Murarrie",
            "Norman Park", "Port of Brisbane", "Ransome", "Seven Hills", "Tingalpa",
            "Wakerly", "Wynnum", "Wynnum West"
        ]
    },
    {
        name: "Brisbane Western Suburbs",
        suburbs: [
            "Anstead", "Ashgrove", "Auchenflower", "Bardon", "Bellbowie", "Brookfield",
            "Chapel Hill", "Chelmer", "Chuwar", "Corinda", "Enoggera Reservoir",
            "Fig Tree Pocket", "Graceville", "Indooroopilly", "Jamboree Heights", "JIndalee",
            "Karana Downs", "Kenmore", "Kenmore Hills", "Kholo", "Lake Manchester",
            "Middle Park", "Milton", "Moggill", "Mount Coot-tha", "Mount Crosby",
            "Mount Ommaney", "Oxley", "Pinjarra Hills", "Pullenvale", "Riverhills",
            "Seventeen Mile Rocks", "Sherwood", "Sinnamon Park", "St Lucia", "Taringa",
            "The Gap", "Toowong", "Upper Brookfield", "Upper Kedron", "Westlake",
            "Wooloowin", "Zillmere"
        ]
    }
];


// Redoing the replacement cleanly:

function LocationsContent() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("search") || "";
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const resultsRef = useRef<HTMLElement>(null);

    // Auto-scroll on initial load if query exists
    useEffect(() => {
        if (initialQuery && resultsRef.current) {
            // Small timeout to ensure render
            setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }
    }, [initialQuery]);

    // Filter Logic
    const filteredLocations = locations.map(region => {
        const matchingSuburbs = region.suburbs.filter(suburb =>
            suburb.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return { ...region, suburbs: matchingSuburbs };
    }).filter(region => region.suburbs.length > 0);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <main className="bg-white">
            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-brand-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-3xl -z-10" />
                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-brand-yellow px-4 py-2 rounded-full mb-6 border border-white/20">
                        <MapPin className="w-5 h-5 fill-current" />
                        <span className="font-bold uppercase tracking-wider text-sm">Service Areas</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Locations We <span className="text-brand-yellow">Teach</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 font-light">
                        Friendly, Affordable Driving Lessons in Brisbane
                    </p>

                    {/* Search Bar - Hero Placement */}
                    <div className="max-w-xl mx-auto relative mt-8">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search your suburb..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="block w-full pl-12 pr-4 py-4 rounded-full bg-white text-brand-black placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-yellow/50 transition-all font-medium text-lg shadow-lg"
                        />
                    </div>
                </div>
            </section>

            {/* Google Map Section */}
            <section className="w-full bg-gray-50 border-b border-gray-100">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d472967.2847890361!2d152.66354677347917!3d-27.38114578686722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b91579aac93d233%3A0x402a35af3deaf40!2sBrisbane%20QLD!5e1!3m2!1sen!2sau!4v1770296661336!5m2!1sen!2sau"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-[400px] md:h-[500px] grayscale-[0.5] hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </section>

            {/* Intro Content */}
            <section className="py-16 border-b border-gray-100">
                <div className="container-custom max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed text-center space-y-6">
                    <p>
                        Your driver's licence gives you the liberty of traveling around the city and beyond whenever you want. But the road to such freedom starts at a professional driving school. If you live in Brisbane and searched for ‘driving lessons near me,’ you definitely did not come across this page by chance.
                    </p>
                    <p>
                        MyLife Driving School provides quality and affordable driving lessons in Brisbane and the surrounding areas. Our friendly, reliable, and accredited driving instructors have years of experience helping students of all ages and backgrounds ace their driving exams and become confident drivers in no time.
                    </p>

                    {/* Locations Illustration */}
                    <div className="mb-10 flex justify-center">
                        <img
                            src="/locations-illustration.svg"
                            alt="Driving Locations Illustration"
                            className="w-full max-w-lg h-auto"
                        />
                    </div>

                    <div className="bg-brand-yellow/10 p-8 rounded-2xl border border-brand-yellow/20 mt-8">
                        <h3 className="text-2xl font-bold font-heading text-brand-black mb-4">Drive for Success with Us!</h3>
                        <p>
                            MyLife is not one of the best driving schools in Brisbane without reason. We have the best driver trainers on board who use a holistic approach to help students learn and improve their driving skills. Whether you are just starting out or looking for a refresher driving course instead, we can help you become a smart driver by developing proper road intelligence.
                        </p>
                    </div>
                </div>
            </section>

            {/* Locations List */}
            <section ref={resultsRef} className="py-20 bg-gray-50">
                <div className="container-custom">
                    {filteredLocations.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredLocations.map((region) => (
                                <div key={region.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
                                    <h3 className="text-xl font-bold font-heading text-brand-black mb-4 pb-4 border-b border-gray-100 flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-brand-yellow" />
                                        {region.name}
                                    </h3>
                                    <ul className="space-y-2">
                                        {region.suburbs.map((suburb) => (
                                            <li key={suburb} className="flex items-center gap-2 text-gray-600 hover:text-brand-black transition-colors">
                                                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow shrink-0" />
                                                {suburb}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-xl text-gray-500 mb-4">No locations found for "{searchQuery}"</p>
                            <Button
                                variant="outline"
                                onClick={() => setSearchQuery("")}
                                className="border-brand-black text-brand-black hover:bg-brand-black hover:text-white"
                            >
                                Clear Search
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="container-custom text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold font-heading text-brand-black mb-6">
                        Can't find your location?
                    </h2>
                    <p className="text-xl text-gray-600 mb-10">
                        Give us a call. We might still be able to help you or recommend a trusted partner.
                    </p>
                    <Link href="/contact">
                        <Button className="bg-brand-black text-white px-10 py-6 text-lg rounded-full hover:bg-brand-black/90 shadow-xl transition-transform hover:-translate-y-1">
                            Contact Us
                        </Button>
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default function LocationsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-yellow"></div>
            </div>
        }>
            <LocationsContent />
        </Suspense>
    );
}

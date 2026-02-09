import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";
import ShapeBlur from "../ui/ShapeBlur";

export function Footer() {
    return (
        <footer className="bg-[#1A1A1A] text-white pt-20 pb-10">
            <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                {/* Brand Column */}
                <div>
                    <div className="mb-6">
                        <Image
                            src="/mylifelogofooter.png"
                            alt="MyLife Driving School"
                            width={180}
                            height={60}
                            className="w-auto h-12 md:h-14 object-contain"
                        />
                    </div>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        Empowering learner drivers with the skills and confidence to stay safe on the road for life.
                    </p>
                    <div className="flex gap-4">
                        {[Facebook, Instagram, Youtube].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="p-3 bg-white/5 rounded-full hover:bg-brand-yellow hover:text-brand-black transition-all duration-300 hover:-translate-y-1"
                            >
                                <Icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-bold font-heading mb-6 text-white border-l-4 border-[#FF1F1F] pl-4">
                        Quick Links
                    </h3>
                    <ul className="space-y-4">
                        {["Home", "About Us", "Instructors", "Locations", "Careers", "Contact"].map((item) => (
                            <li key={item}>
                                <Link
                                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                                    className="text-gray-400 hover:text-brand-yellow transition-colors flex items-center gap-2 group"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-lg font-bold font-heading mb-6 text-white border-l-4 border-[#FFC000] pl-4">
                        Our Services
                    </h3>
                    <ul className="space-y-4">
                        {["Single Lessons", "Lesson Packages", "Test Preparation", "Refresher Courses", "Keys2Drive"].map((item) => (
                            <li key={item}>
                                <Link href="#" className="text-gray-400 hover:text-brand-yellow transition-colors">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-bold font-heading mb-6 text-white border-l-4 border-[#00FF00] pl-4">
                        Contact Us
                    </h3>
                    <ul className="space-y-5">
                        <li className="flex items-start gap-4 text-gray-400 group">
                            <MapPin className="w-5 h-5 text-brand-yellow shrink-0 mt-1" />
                            <span className="group-hover:text-white transition-colors">Brisbane, Queensland<br />Australia</span>
                        </li>
                        <li className="flex items-center gap-4 text-gray-400 group">
                            <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
                            <a href="tel:0456860714" className="group-hover:text-white transition-colors">0456 860 714</a>
                        </li>
                        <li className="flex items-center gap-4 text-gray-400 group">
                            <Mail className="w-5 h-5 text-brand-yellow shrink-0" />
                            <a href="mailto:hello@mylifedrivingschool.com.au" className="group-hover:text-white transition-colors">hello@mylifedrivingschool.com.au</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container-custom border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm relative">
                <p>&copy; {new Date().getFullYear()} MyLife Driving School. All rights reserved.</p>

                {/* ShapeBlur Effect */}
                <a
                    href="https://www.anantasystems.com.au/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:block absolute left-1/2 top-[80%] -translate-x-1/2 -translate-y-1/2 w-32 h-32 opacity-50 hover:opacity-80 transition-opacity"
                >
                    <ShapeBlur variation={0} pixelRatioProp={2} shapeSize={1.2} roundness={0.4} borderSize={0.15} circleSize={0.2} circleEdge={0.5} />
                </a>

                <div className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-8 mt-4 md:mt-0">
                    <Link href="/privacy-policy" className="hover:text-brand-yellow transition-colors">Privacy Policy</Link>
                    <Link href="/terms-conditions" className="hover:text-brand-yellow transition-colors">Terms & Conditions</Link>
                    <Link href="/code-of-conduct" className="hover:text-brand-yellow transition-colors">Code of Conduct</Link>
                </div>
            </div>
        </footer>
    );
}

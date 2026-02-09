"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

// Navigation - Minimal & Clear
const navigation = [
    { name: "Home", href: "/" },
    { name: "Instructor", href: "/instructors" },
    { name: "About", href: "/about" },
    { name: "Services and Pricing", href: "/services-pricing" },
    {
        name: "Resources",
        href: "#",
        children: [
            { name: "Educational Videos", href: "/resources/educational-videos" },
            { name: "Safe Driving Tips", href: "/resources/safe-driving-tips" },
            { name: "FAQs", href: "/resources/faqs" },
        ]
    },
    { name: "Location", href: "/locations" },
    { name: "Blog", href: "/blog" },
    { name: "Testimonials", href: "/testimonials" },
];

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Helper to close mobile menu on nav click
    const handleNavClick = () => setMobileMenuOpen(false);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm transition-all duration-300 ease-soft",
                scrolled ? "shadow-sm py-3" : "py-5 shadow-none"
            )}
        >
            <div className="container-custom flex items-center justify-between">
                {/* Logo - Official Asset */}
                <Link href="/" className="flex items-center gap-3 group">
                    <Image
                        src="/logo.png"
                        alt="MyLife Driving School"
                        width={180}
                        height={60}
                        className="w-auto h-12 md:h-14 object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Nav - Minimal */}
                <nav className="hidden md:flex items-center gap-6">
                    {navigation.map((item) => (
                        <div key={item.name} className="relative group">
                            <Link
                                href={item.href}
                                onClick={(e) => item.href === "#" && e.preventDefault()}
                                className={cn(
                                    "flex items-center gap-1 text-sm font-bold text-brand-black transition-colors relative py-2",
                                    item.href === "#" ? "cursor-default" : "hover:text-brand-yellow"
                                )}
                            >
                                {item.name}
                                {item.children && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />}
                                {/* Animated Underline (Yellow) */}
                                <span className={cn(
                                    "absolute bottom-0 left-0 h-0.5 bg-brand-yellow transition-all duration-300",
                                    item.href === "#" ? "w-0" : "w-0 group-hover:w-full"
                                )} />
                            </Link>

                            {/* Dropdown Menu */}
                            {item.children && (
                                <div className="absolute top-full left-0 w-56 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-soft">
                                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2">
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                href={child.href}
                                                className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-brand-yellow/10 hover:text-brand-black transition-colors"
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Desktop Actions - Friendly Confidence */}
                <div className="hidden md:flex items-center gap-6">
                    <a
                        href="tel:0456860714"
                        className="flex items-center gap-2 text-sm font-bold text-brand-black hover:text-brand-yellow transition-colors"
                    >
                        <Phone className="w-4 h-4 fill-current" />
                        0456 860 714
                    </a>
                    <Link href="/contact">
                        <Button variant="primary">
                            Book Now
                        </Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-brand-black"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-2 max-h-[80vh] overflow-y-auto">
                    {navigation.map((item) => (
                        <div key={item.name} className="flex flex-col">
                            <Link
                                href={item.href}
                                className="text-xl font-bold text-brand-black py-2"
                                onClick={(e) => {
                                    if (item.href === "#") {
                                        e.preventDefault();
                                    } else if (!item.children) {
                                        handleNavClick();
                                    }
                                }}
                            >
                                {item.name}
                            </Link>
                            {/* Mobile Submenu - Indented */}
                            {item.children && (
                                <div className="flex flex-col pl-4 gap-3 mt-2 border-l-2 border-brand-yellow/30">
                                    {item.children.map((child) => (
                                        <Link
                                            key={child.name}
                                            href={child.href}
                                            className="text-lg font-medium text-gray-600 hover:text-brand-black"
                                            onClick={handleNavClick}
                                        >
                                            {child.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <hr className="border-gray-100 my-2" />
                    <Link href="/contact" onClick={handleNavClick}>
                        <Button className="w-full text-lg justify-center">Book Now</Button>
                    </Link>
                </div>
            )}
        </header>
    );
}

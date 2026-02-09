"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BLOG_POSTS } from "@/lib/blogData";

function BlogContent() {
    return (
        <main className="bg-white pt-32 pb-20">
            <div className="container-custom mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-brand-black">
                        Our <span className="text-brand-yellow">Blog</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Latest news, tips, and success stories from MyLife Driving School.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {BLOG_POSTS.map((post, index) => (
                        <Link
                            href={`/blog/${post.slug}`}
                            key={index}
                            className="group flex flex-col h-full bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-brand-yellow/30"
                        >
                            {/* Image Area */}
                            <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                                {post.image ? (
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-brand-black/5 group-hover:bg-brand-yellow/10 transition-colors flex items-center justify-center text-gray-400">
                                        <span className="font-heading font-bold text-2xl opacity-20">MyLife Blog</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col flex-grow p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-brand-yellow/10 text-brand-black/80">
                                        <Tag className="w-3 h-3" />
                                        {post.category}
                                    </span>
                                </div>

                                <h2 className="text-xl font-bold text-brand-black mb-3 group-hover:text-brand-yellow transition-colors line-clamp-2">
                                    {post.title}
                                </h2>

                                <p className="text-gray-500 text-sm mb-6 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-200/60">
                                    <div className="flex items-center gap-2 text-sm text-gray-400">
                                        <User className="w-4 h-4" />
                                        <span>{post.author}</span>
                                    </div>
                                    <span className="text-brand-yellow font-medium text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                        Read More <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default function BlogPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BlogContent />
        </Suspense>
    );
}

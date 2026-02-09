"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, User, Tag, Calendar, ImageIcon } from "lucide-react";
import { notFound, useParams } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blogData";

function BlogPostContent() {
    const params = useParams();
    const slug = params.slug as string;
    const post = BLOG_POSTS.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="pt-40 pb-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Post not found</h1>
                <Link href="/blog">
                    <Button variant="primary">Back to Blog</Button>
                </Link>
            </div>
        );
    }

    return (
        <main className="bg-white pt-32 pb-20">
            <div className="container-custom max-w-3xl mx-auto">
                <Link href="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-yellow transition-colors mb-8 group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Blog
                </Link>

                <div className="flex flex-wrap gap-4 items-center text-sm text-gray-400 mb-6">
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                        <Tag className="w-4 h-4" />
                        {post.category}
                    </span>
                    <span className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {post.author}
                    </span>
                    <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                    </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-bold font-heading text-brand-black mb-12 leading-tight">
                    {post.title}
                </h1>

                {/* Large Image Placeholder */}
                <div className="w-full bg-gray-100 rounded-2xl aspect-video mb-12 flex items-center justify-center border border-gray-200 overflow-hidden relative group">
                    {post.image ? (
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    ) : (
                        <div className="absolute inset-0 bg-brand-black/5 flex flex-col items-center justify-center text-gray-400 gap-4 transition-colors">
                            <ImageIcon className="w-16 h-16 opacity-50" />
                            <span className="font-heading font-bold text-2xl opacity-40 uppercase tracking-widest">Blog Post Image</span>
                        </div>
                    )}
                </div>

                {/* Content Area */}
                <div className="prose prose-lg max-w-none text-gray-600 prose-headings:font-heading prose-headings:font-bold prose-headings:text-brand-black prose-a:text-brand-yellow prose-a:no-underline hover:prose-a:underline prose-strong:text-brand-black">
                    {post.content ? (
                        <div dangerouslySetInnerHTML={{ __html: post.content }} />
                    ) : (
                        <>
                            <p className="lead text-xl text-gray-500 mb-8 italic">
                                Full article content coming soon...
                            </p>
                            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 space-y-4">
                                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded w-4/5 animate-pulse"></div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}

export default function BlogPostPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BlogPostContent />
        </Suspense>
    );
}

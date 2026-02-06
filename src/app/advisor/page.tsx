"use client";

import { useState } from "react";
import { AdvisorForm } from "@/components/AdvisorForm";
import { Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function AdvisorPage() {
    const [recommendation, setRecommendation] = useState<string | null>(null);

    return (
        <div className="container mx-auto max-w-4xl px-4 py-12 md:py-24">
            <div className="mb-12 text-center">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    AI Pet Food Advisor
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                    Tell us about your furry, feathered, or scaled friend, and our advanced AI will curate the perfect nutritional plan for them.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Form Section */}
                <div className="lg:col-span-1">
                    <AdvisorForm onRecommendation={setRecommendation} />
                </div>

                {/* Result Section */}
                <div className="lg:col-span-2">
                    {recommendation ? (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-xl border bg-card p-8 shadow-sm">
                            <div className="mb-6 flex items-center space-x-2 text-primary">
                                <Sparkles className="h-6 w-6" />
                                <h2 className="text-2xl font-bold">Recommended Plan</h2>
                            </div>
                            <div className="prose prose-gray dark:prose-invert max-w-none text-foreground">
                                <ReactMarkdown
                                    components={{
                                        h2: ({ ...props }) => <h2 className="text-2xl font-bold text-primary mt-8 mb-4 border-b pb-2 flex items-center gap-2" {...props} />,
                                        h3: ({ ...props }) => <h3 className="text-lg font-semibold text-foreground mt-4 mb-2" {...props} />,
                                        strong: ({ ...props }) => <strong className="font-bold text-foreground" {...props} />,
                                        ul: ({ ...props }) => <ul className="list-none space-y-2 mb-4" {...props} />,
                                        li: ({ ...props }) => <li className="relative pl-5 before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold text-muted-foreground" {...props} />,
                                        p: ({ ...props }) => <p className="mb-4 leading-relaxed text-muted-foreground" {...props} />,
                                    }}
                                >
                                    {recommendation}
                                </ReactMarkdown>
                            </div>
                        </div>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center text-muted-foreground">
                            <Sparkles className="mb-4 h-12 w-12 opacity-20" />
                            <p>Fill out the form to see your pet's personalized nutrition plan here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

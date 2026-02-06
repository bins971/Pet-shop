"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");
        // Simulate sending
        setTimeout(() => setStatus("sent"), 1500);
    };

    return (
        <div className="container mx-auto px-4 py-12 md:py-24">
            <div className="mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-6 text-foreground">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Have a question about a product or need advice for your pet? Our team is here to help!
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-foreground">Contact Information</h2>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-lg text-primary mt-1">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground">Email Us</h3>
                                        <p className="text-muted-foreground mt-1">support@pawfectchoice.com</p>
                                        <p className="text-muted-foreground">sales@pawfectchoice.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-lg text-primary mt-1">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground">Call Us</h3>
                                        <p className="text-muted-foreground mt-1">+1 (555) 123-4567</p>
                                        <p className="text-sm text-muted-foreground mt-1">Mon-Fri, 9am - 6pm EST</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-lg text-primary mt-1">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground">Visit Us</h3>
                                        <p className="text-muted-foreground mt-1">
                                            123 Pet Street<br />
                                            Animal City, AC 90210
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-secondary/50 rounded-xl border border-secondary">
                            <h3 className="font-bold text-foreground mb-2">Need Immediate Help?</h3>
                            <p className="text-muted-foreground text-sm">
                                Check out our <a href="/advisor" className="text-primary font-semibold hover:underline">AI Advisor</a> for instant answers to nutrition questions!
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-card border rounded-xl p-8 shadow-sm">
                        <h2 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h2>
                        {status === "sent" ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <div className="mx-auto w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                    <Send className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                                <Button
                                    variant="link"
                                    onClick={() => setStatus("idle")}
                                    className="mt-4"
                                >
                                    Send another message
                                </Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name</label>
                                        <input
                                            id="firstName"
                                            required
                                            className="w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            placeholder="John"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name</label>
                                        <input
                                            id="lastName"
                                            required
                                            className="w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        className="w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium text-foreground">Subject</label>
                                    <select
                                        id="subject"
                                        className="w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <option>General Inquiry</option>
                                        <option>Order Support</option>
                                        <option>Product Question</option>
                                        <option>Technical Issue</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={4}
                                        className="w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                                        placeholder="How can we help you?"
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={status === "sending"}>
                                    {status === "sending" ? "Sending..." : "Send Message"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

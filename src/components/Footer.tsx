"use client";

import Link from "next/link";
import { PawPrint } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-muted/30 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <PawPrint className="h-6 w-6 text-primary" />
                            <span className="font-bold text-xl tracking-tight">Pawfect Choice</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                            Premium products and AI-powered nutrition advice to help your furry friends live their best lives.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase text-foreground">Shop</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/shop?cat=food" className="hover:text-primary transition-colors">Food & Nutrition</Link></li>
                            <li><Link href="/shop?cat=toys" className="hover:text-primary transition-colors">Toys & Enrichment</Link></li>
                            <li><Link href="/shop?cat=accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
                            <li><Link href="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase text-foreground">Company</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Support</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase text-foreground">Newsletter</h3>
                        <p className="mb-4 text-sm text-muted-foreground">
                            Subscribe to get special offers, free giveaways, and nutrition updates.
                        </p>
                        <form className="flex space-x-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            <button type="submit" className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                Join
                            </button>
                        </form>
                    </div>
                </div>
                <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Pawfect Choice. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

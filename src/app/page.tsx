"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { BackgroundAnimals } from "@/components/BackgroundAnimals";

const FEATURED_PRODUCTS = [
  { id: "1", name: "Premium Dog Food", price: 49.99, category: "Food", image: "/placeholder-1.jpg" },
  { id: "2", name: "Cat Climbing Tree", price: 89.99, category: "Furniture", image: "/placeholder-2.jpg" },
  { id: "3", name: "Squeaky Bone Toy", price: 12.99, category: "Toys", image: "/placeholder-3.jpg" },
  { id: "4", name: "Natural Cat Treats", price: 9.99, category: "Treats", image: "/placeholder-4.jpg" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary px-4 py-24 md:py-32">
        {/* Background Pattern/Gradient */}
        {/* Background Pattern/Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
        <BackgroundAnimals />

        <div className="container relative mx-auto flex flex-col items-center text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">
              <Star className="mr-2 h-4 w-4 fill-current" />
              #1 Rated Pet Shop 2026
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Give Your Pet the <span className="text-secondary-foreground">Best Life</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-10 max-w-2xl text-lg text-primary-foreground md:text-xl"
          >
            Premium products, expert advice, and AI-powered nutrition plans tailored just for your furry friend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          >
            <Button size="lg" variant="secondary" asChild className="text-lg">
              <Link href="/shop">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-lg">
              <Link href="/advisor">Try AI Advisor</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Trending Now</h2>
              <p className="mt-2 text-gray-800 dark:text-gray-200">Our most popular picks this week.</p>
            </div>
            <Link href="/shop" className="hidden text-primary hover:underline sm:inline-block">
              View all products
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="ghost" asChild>
              <Link href="/shop">View all products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* AI Feature Teaser */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative overflow-hidden rounded-2xl bg-secondary p-8 md:p-12">
              <div className="relative z-10">
                <Heart className="mb-6 h-12 w-12 text-secondary-foreground" />
                <h2 className="mb-4 text-3xl font-bold text-secondary-foreground">
                  Unsure what to feed them?
                </h2>
                <p className="mb-8 text-lg text-secondary-foreground">
                  Our advanced AI analyzes your pet&apos;s age, breed, and activity level to recommend the perfect diet plan. No more guessing games.
                </p>
                <Button size="lg" variant="default" className="bg-background text-foreground hover:bg-background/90" asChild>
                  <Link href="/advisor">Get Free Recommendation</Link>
                </Button>
              </div>
              {/* Decorative Circle */}
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/10" />
            </div>
            <motion.div
              className="space-y-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.2
                  }
                }
              }}
            >
              <motion.div
                className="flex items-start"
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0 }
                }}
              >
                <div className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-xl font-bold text-primary">1</span>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-bold text-foreground">Tell us about your pet</h3>
                  <p className="text-muted-foreground font-medium">Simple details like age, weight, and breed help us understand their needs.</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-start"
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0 }
                }}
              >
                <div className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-xl font-bold text-primary">2</span>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-bold text-foreground">AI Analysis</h3>
                  <p className="text-muted-foreground font-medium">Our Gemini-powered AI scans thousands of nutritional data points instantly.</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-start"
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0 }
                }}
              >
                <div className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-xl font-bold text-primary">3</span>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-bold text-foreground">Get a detailed plan</h3>
                  <p className="text-muted-foreground font-medium">Receive a personalized feeding guide and product recommendations.</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

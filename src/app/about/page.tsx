import { PawPrint, Heart, ShieldCheck } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-24">
            <div className="mx-auto max-w-3xl text-center mb-16">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-6">
                    About Pawfect Choice
                </h1>
                <p className="text-lg text-muted-foreground">
                    We believe every pet deserves the best. That's why we combine premium products with cutting-edge AI technology to ensure your furry friends live their healthiest, happiest lives.
                </p>
            </div>

            <div className="grid gap-12 md:grid-cols-3 mb-20">
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                        <Heart className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Passion for Pets</h3>
                    <p className="text-muted-foreground">
                        Founded by pet lovers, for pet lovers. We treat every customer's pet like our own.
                    </p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                        <ShieldCheck className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Premium Quality</h3>
                    <p className="text-muted-foreground">
                        We strictly vet all our suppliers to ensure only safe, high-quality ingredients and materials.
                    </p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                        <PawPrint className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">AI Innovation</h3>
                    <p className="text-muted-foreground">
                        Using Google's Gemini technology, we provide personalized nutrition advice instantly.
                    </p>
                </div>
            </div>

            <div className="prose prose-gray dark:prose-invert mx-auto max-w-3xl text-foreground">
                <h2>Our Story</h2>
                <p>
                    Pawfect Choice started in 2024 with a simple mission: to make pet care easier and smarter. Frustrated by the overwhelming amount of conflicting nutritional advice online, we decided to build a platform that simplifies the process.
                </p>
                <p>
                    Today, we serve thousands of happy pets across the country, providing them with the toys, food, and accessories they love, backed by data-driven insights.
                </p>
            </div>
        </div>
    );
}

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const ALL_PRODUCTS = [
    { id: "1", name: "Premium Dog Food", price: 49.99, category: "Food", image: "/placeholder-1.jpg" },
    { id: "2", name: "Cat Climbing Tree", price: 89.99, category: "Furniture", image: "/placeholder-2.jpg" },
    { id: "3", name: "Squeaky Bone Toy", price: 12.99, category: "Toys", image: "/placeholder-3.jpg" },
    { id: "4", name: "Natural Cat Treats", price: 9.99, category: "Treats", image: "/placeholder-4.jpg" },
    { id: "5", name: "Orthopedic Dog Bed", price: 59.99, category: "Furniture", image: "/placeholder-5.jpg" },
    { id: "6", name: "Automatic Feeder", price: 129.99, category: "Accessories", image: "/placeholder-6.jpg" },
    { id: "7", name: "Bird Cage Deluxe", price: 79.99, category: "Accessories", image: "/placeholder-7.jpg" },
    { id: "8", name: "Hamster Wheel", price: 15.99, category: "Toys", image: "/placeholder-8.jpg" },
];

export default async function ShopPage(props: {
    searchParams: Promise<{ cat?: string }>;
}) {
    const searchParams = await props.searchParams;
    const category = searchParams.cat || "All";

    const filteredProducts = category === "All"
        ? ALL_PRODUCTS
        : ALL_PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());

    const categories = ["All", "Food", "Toys", "Accessories", "Furniture", "Treats"];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Shop Premium Products</h1>
                    <p className="text-muted-foreground mt-2">Everything your pet needs, delivered to your door.</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 shrink-0 space-y-6">
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <h3 className="font-semibold mb-4 text-foreground">Categories</h3>
                        <div className="space-y-2">
                            {categories.map((cat) => (
                                <Link
                                    key={cat}
                                    href={`/shop?cat=${cat}`}
                                    className={`block text-sm transition-colors hover:text-primary ${(category === cat || (category === "All" && cat === "All"))
                                        ? "font-bold text-primary"
                                        : "text-muted-foreground"
                                        }`}
                                >
                                    {cat}
                                </Link>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 border rounded-xl border-dashed">
                            <p className="text-muted-foreground">No products found in this category.</p>
                            <Button variant="link" asChild className="mt-2">
                                <Link href="/shop">Clear Filters</Link>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

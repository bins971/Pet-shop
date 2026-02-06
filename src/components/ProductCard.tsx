"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

interface ProductProps {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
}

export function ProductCard({ product }: { product: ProductProps }) {
    const { addItem } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        addItem(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
            transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
            className="group relative flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-300"
        >
            <div className="relative aspect-square overflow-hidden bg-muted/30 p-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <motion.div
                    className="text-6xl filter drop-shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                    🐾
                </motion.div>
                {product.image && product.image !== "/placeholder.jpg" && (
                    // Placeholder image logic: In a real app we'd use Next/Image. 
                    // For now, keeping the emoji or existing placeholder approach but assuming 'image' might be used later.
                    <span className="sr-only">{product.name} image</span>
                )}
            </div>
            <div className="flex flex-1 flex-col p-5">
                <div className="flex-1">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                        {product.category}
                    </p>
                    <h3 className="mb-2 text-lg font-bold leading-tight tracking-tight text-foreground">
                        {product.name}
                    </h3>
                </div>
                <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">
                        ₱{product.price.toFixed(2)}
                    </span>
                    <Button
                        size="sm"
                        onClick={handleAddToCart}
                        className={`transition-all duration-300 ${isAdded
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                            }`}
                    >
                        {isAdded ? (
                            <>
                                <Check className="mr-2 h-4 w-4" /> Added
                            </>
                        ) : (
                            <>
                                <ShoppingCart className="mr-2 h-4 w-4" /> Add
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}

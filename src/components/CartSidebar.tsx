"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

export function CartSidebar() {
    const { items, removeItem, updateQuantity, totalPrice, isOpen, toggleCart } = useCart();
    const sidebarRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (isOpen && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
                toggleCart();
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen, toggleCart]);

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    "fixed inset-0 z-[99] bg-black/40 backdrop-blur-sm transition-opacity duration-300",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
            />

            {/* Sidebar Panel */}
            <div
                ref={sidebarRef}
                className={cn(
                    "fixed inset-y-0 right-0 z-[100] w-full max-w-md flex flex-col bg-background shadow-2xl transition-transform duration-300 ease-in-out border-l",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold flex items-center">
                        <ShoppingBag className="mr-2 h-5 w-5" /> Your Cart
                    </h2>
                    <Button variant="ghost" size="icon" onClick={toggleCart}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-4">
                            <ShoppingBag className="h-12 w-12 opacity-20" />
                            <p>Your cart is empty.</p>
                            <Button variant="link" onClick={toggleCart}>Continue Shopping</Button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-4 p-3 rounded-lg border bg-card/50">
                                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-muted flex items-center justify-center">
                                    <div className="text-2xl">🐾</div>
                                </div>
                                <div className="flex flex-1 flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-medium line-clamp-1">{item.name}</h3>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 text-destructive hover:text-destructive"
                                            onClick={() => removeItem(item.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <p className="font-semibold">₱{item.price.toFixed(2)}</p>
                                        <div className="flex items-center space-x-2">
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="w-4 text-center text-sm">{item.quantity}</span>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="bg-muted/10 p-6 border-t space-y-4">
                        <div className="flex items-center justify-between font-medium">
                            <span>Subtotal</span>
                            <span>₱{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>₱{totalPrice.toFixed(2)}</span>
                        </div>
                        <Button className="w-full" size="lg" onClick={() => {
                            toggleCart();
                            window.location.href = "/checkout";
                        }}>
                            Checkout
                        </Button>
                    </div>
                )}
            </div>
        </>
    );
}

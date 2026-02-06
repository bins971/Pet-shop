"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Check, CreditCard, Loader2, MapPin, Truck, Wallet } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

type PaymentMethod = "credit_card" | "paypal" | "cod";

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const router = useRouter();

    const [currentStep, setCurrentStep] = useState<"shipping" | "payment" | "processing" | "success">("shipping");
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("credit_card");
    const [isLoading, setIsLoading] = useState(false);

    // Shipping State
    const [shipping, setShipping] = useState({
        fullName: "",
        address: "",
        city: "",
        zip: "",
        country: "United States" // default
    });

    const isShippingValid = shipping.fullName && shipping.address && shipping.city && shipping.zip;

    // Simulation of "Deep Logic" processing
    const handlePlaceOrder = async () => {
        setIsLoading(true);
        setCurrentStep("processing");

        // Simulate API delay and validation logic
        await new Promise(resolve => setTimeout(resolve, 2000));

        // "Deep Logic": Simulate random failure (optional, maybe too annoying for user?) 
        // Let's stick to success for now but imply complex processing.

        clearCart();
        setIsLoading(false);
        setCurrentStep("success");
    };

    // Redirect if empty (on mount)
    useEffect(() => {
        if (items.length === 0 && currentStep !== "success") {
            // Optional: could redirect back to shop if they try to access checkout empty
            // But keeping it accessible for "empty state" UI is fine too.
        }
    }, [items, currentStep]);

    if (items.length === 0 && currentStep !== "success") {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added any premium pet products yet.</p>
                <Button asChild>
                    <Link href="/shop">Start Shopping</Link>
                </Button>
            </div>
        );
    }

    if (currentStep === "success") {
        return (
            <div className="container mx-auto px-4 py-24 text-center max-w-lg">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-8 rounded-2xl border bg-card shadow-lg"
                >
                    <div className="mx-auto w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                        <Check className="h-10 w-10" />
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
                    <p className="text-muted-foreground mb-6">
                        Thank you for your purchase. We're getting your items ready for shipment. an email confirmation has been sent to you.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-lg mb-6 text-left text-sm space-y-2">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Order ID:</span>
                            <span className="font-mono font-bold">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Amount Paid:</span>
                            <span className="font-bold text-primary">₱{totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                    <Button onClick={() => router.push("/shop")} className="w-full">
                        Continue Shopping
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 md:py-16">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Secure Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Flow */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Step 1: Shipping */}
                    <div className={`rounded-xl border p-6 bg-card transition-all ${currentStep === "payment" ? "opacity-60 pointer-events-none grayscale" : ""}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${currentStep === "shipping" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>1</div>
                            <h2 className="text-xl font-bold">Shipping Information</h2>
                        </div>

                        {currentStep === "shipping" && (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-1.5">Full Name</label>
                                    <input
                                        className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        placeholder="John Doe"
                                        value={shipping.fullName}
                                        onChange={e => setShipping({ ...shipping, fullName: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-1.5">Address</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <input
                                            className="w-full h-11 rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            placeholder="123 Pet Street"
                                            value={shipping.address}
                                            onChange={e => setShipping({ ...shipping, address: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-1.5">City</label>
                                        <input
                                            className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            placeholder="New York"
                                            value={shipping.city}
                                            onChange={e => setShipping({ ...shipping, city: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1.5">Zip Code</label>
                                        <input
                                            className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            placeholder="10001"
                                            value={shipping.zip}
                                            onChange={e => setShipping({ ...shipping, zip: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <Button
                                        className="w-full h-12"
                                        disabled={!isShippingValid}
                                        onClick={() => setCurrentStep("payment")}
                                    >
                                        Continue to Payment
                                    </Button>
                                </div>
                            </div>
                        )}
                        {currentStep !== "shipping" && (
                            <div className="flex items-center justify-between text-sm">
                                <p className="text-muted-foreground">{shipping.address}, {shipping.city} {shipping.zip}</p>
                                <Button variant="link" size="sm" onClick={() => setCurrentStep("shipping")}>Edit</Button>
                            </div>
                        )}
                    </div>

                    {/* Step 2: Payment */}
                    <div className={`rounded-xl border p-6 bg-card transition-all ${currentStep === "shipping" ? "opacity-50 pointer-events-none" : ""}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${currentStep === "payment" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>2</div>
                            <h2 className="text-xl font-bold">Payment Method</h2>
                        </div>

                        {currentStep === "payment" && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-3 gap-3">
                                    <button
                                        className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === "credit_card" ? "border-primary bg-primary/5 text-primary ring-1 ring-primary" : "hover:bg-accent"}`}
                                        onClick={() => setPaymentMethod("credit_card")}
                                    >
                                        <CreditCard className="h-6 w-6" />
                                        <span className="text-xs font-semibold">Card</span>
                                    </button>
                                    <button
                                        className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === "paypal" ? "border-primary bg-primary/5 text-primary ring-1 ring-primary" : "hover:bg-accent"}`}
                                        onClick={() => setPaymentMethod("paypal")}
                                    >
                                        <div className="font-bold italic text-lg leading-none">P</div>
                                        <span className="text-xs font-semibold">PayPal</span>
                                    </button>
                                    <button
                                        className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === "cod" ? "border-primary bg-primary/5 text-primary ring-1 ring-primary" : "hover:bg-accent"}`}
                                        onClick={() => setPaymentMethod("cod")}
                                    >
                                        <Wallet className="h-6 w-6" />
                                        <span className="text-xs font-semibold">Cash</span>
                                    </button>
                                </div>

                                <AnimatePresence mode="wait">
                                    {paymentMethod === "credit_card" && (
                                        <motion.div
                                            key="cc"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="space-y-4"
                                        >
                                            <div>
                                                <label className="block text-sm font-semibold mb-1.5">Card Number</label>
                                                <input className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="0000 0000 0000 0000" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-semibold mb-1.5">Expiry</label>
                                                    <input className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="MM/YY" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold mb-1.5">CVC</label>
                                                    <input className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="123" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                    {paymentMethod === "paypal" && (
                                        <motion.div
                                            key="paypal"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="p-4 bg-blue-50 text-blue-800 rounded-lg text-sm"
                                        >
                                            You will be redirected to PayPal to verify your secure transaction after clicking Place Order.
                                        </motion.div>
                                    )}
                                    {paymentMethod === "cod" && (
                                        <motion.div
                                            key="cod"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="p-4 bg-muted rounded-lg text-sm text-foreground"
                                        >
                                            Pay in cash upon delivery. Additional verification may be required upon arrival.
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <Button
                                    className="w-full h-14 text-lg font-bold shadow-xl"
                                    onClick={handlePlaceOrder}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...
                                        </>
                                    ) : (
                                        `Place Order - ₱${totalPrice.toFixed(2)}`
                                    )}
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 rounded-xl border bg-card/50 backdrop-blur-sm shadow-sm p-6">
                        <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto mb-6 pr-2">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-4 items-start">
                                    <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center shrink-0">🐾</div>
                                    <div className="flex-1 text-sm">
                                        <p className="font-medium line-clamp-1">{item.name}</p>
                                        <p className="text-muted-foreground">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-medium text-sm">₱{(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>₱{totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Tax (Estimated)</span>
                                <span>₱{(totalPrice * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t font-bold text-lg">
                                <span>Total</span>
                                <span>₱{(totalPrice * 1.08).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, PawPrint, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AdvisorFormProps {
    onRecommendation: (recommendation: string) => void;
}

export function AdvisorForm({ onRecommendation }: AdvisorFormProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        petType: "Dog",
        customPetType: "",
        age: "",
        ageUnit: "Years",
        weight: "",
        activityLevel: "Moderate",
        allergies: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const finalPetType = formData.petType === "Other" ? formData.customPetType : formData.petType;

        try {
            const res = await fetch("/api/recommend", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    petType: finalPetType,
                    age: `${formData.age} ${formData.ageUnit}`
                }),
            });

            if (!res.ok) throw new Error("Failed to fetch recommendation");

            const data = await res.json();
            if (data.error) throw new Error(data.error);

            onRecommendation(data.recommendation);
        } catch (error) {
            console.error(error);
            setError("We couldn't generate a recommendation right now. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    // Increased height (h-11) and padding for a "bigger" feel
    const inputClasses = "w-full rounded-md border border-input bg-background px-4 h-11 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all text-foreground";
    const labelClasses = "block text-sm font-semibold mb-2 text-foreground";

    return (
        <form onSubmit={handleSubmit} className="space-y-8 rounded-xl border bg-card/50 backdrop-blur-sm p-8 shadow-sm ring-1 ring-border/50">
            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="rounded-md bg-destructive/15 p-4 text-sm text-destructive flex items-center gap-2 overflow-hidden mb-6"
                    >
                        <AlertCircle className="h-5 w-5 shrink-0" />
                        <p>{error}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="space-y-6">
                <div className="space-y-4">
                    <div>
                        <label className={labelClasses}>Pet Type</label>
                        <div className="relative">
                            <select
                                className={inputClasses}
                                value={formData.petType}
                                onChange={(e) => setFormData({ ...formData, petType: e.target.value })}
                            >
                                {["Dog", "Cat", "Bird", "Rabbit", "Other"].map(type => (
                                    <option key={type} className="bg-background text-foreground" value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Conditional Input for "Other" with animation */}
                    <AnimatePresence>
                        {formData.petType === "Other" && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                className="overflow-hidden"
                            >
                                <label className={labelClasses}>Please Specify</label>
                                <input
                                    type="text"
                                    required
                                    className={inputClasses}
                                    placeholder="e.g., Hamster, Lizard..."
                                    value={formData.customPetType}
                                    onChange={(e) => setFormData({ ...formData, customPetType: e.target.value })}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className={labelClasses}>Age</label>
                        <div className="grid grid-cols-[1fr,1.2fr] gap-3">
                            <input
                                type="number"
                                step="any"
                                required
                                className={`${inputClasses} px-2 text-center`}
                                value={formData.age}
                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                placeholder="Num"
                            />
                            <select
                                className={inputClasses}
                                value={formData.ageUnit}
                                onChange={(e) => setFormData({ ...formData, ageUnit: e.target.value })}
                            >
                                <option className="bg-background text-foreground" value="Years">Years</option>
                                <option className="bg-background text-foreground" value="Months">Months</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className={labelClasses}>Weight (kg)</label>
                        <input
                            type="number"
                            required
                            min="0"
                            step="0.1"
                            className={inputClasses}
                            value={formData.weight}
                            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                            placeholder="kg"
                        />
                    </div>
                </div>

                <div>
                    <label className={labelClasses}>Activity Level</label>
                    <div className="grid grid-cols-3 gap-3">
                        {["Low", "Moderate", "High"].map((level) => (
                            <button
                                key={level}
                                type="button"
                                className={`rounded-md border h-11 px-1 text-sm font-medium transition-all duration-200 flex items-center justify-center ${formData.activityLevel === level
                                    ? "bg-primary text-primary-foreground border-primary ring-2 ring-primary/20"
                                    : "hover:bg-accent hover:text-accent-foreground border-input bg-transparent"
                                    }`}
                                onClick={() => setFormData({ ...formData, activityLevel: level })}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className={labelClasses}>Allergies/Preferences (Optional)</label>
                    <textarea
                        className={inputClasses.replace("h-11", "min-h-[100px] py-3")}
                        placeholder="e.g. Chicken allergy, likes wet food..."
                        rows={3}
                        value={formData.allergies}
                        onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                    />
                </div>
            </div>

            <Button type="submit" className="w-full h-12 text-base shadow-lg transition-all hover:scale-[1.01] hover:shadow-xl" size="lg" disabled={loading}>
                {loading ? (
                    <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...
                    </>
                ) : (
                    <>
                        <PawPrint className="mr-2 h-5 w-5" /> Generate Nutrition Plan
                    </>
                )}
            </Button>
        </form>
    );
}

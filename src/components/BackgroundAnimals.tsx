"use client";

import { PawPrint, Dog, Cat, Bird, Fish, Bone, Rabbit } from "lucide-react";
import { motion } from "framer-motion";

export function BackgroundAnimals() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-10">
            {/* Top Left Area */}
            <PawPrint className="absolute top-10 left-10 h-12 w-12 -rotate-12 text-white" />
            <Dog className="absolute top-32 left-[15%] h-16 w-16 rotate-6 text-white" />

            {/* Top Right Area */}
            <Cat className="absolute top-20 right-20 h-14 w-14 -rotate-6 text-white" />
            <Bone className="absolute top-48 right-[10%] h-10 w-10 rotate-45 text-white" />

            {/* Center/Hero Area - Keep sparse to avoid blocking text */}
            <Bird className="absolute top-[40%] left-[5%] h-10 w-10 -rotate-12 text-white" />
            <Fish className="absolute top-[35%] right-[5%] h-12 w-12 rotate-12 text-white" />

            {/* Bottom Area */}
            <Rabbit className="absolute bottom-20 left-20 h-14 w-14 rotate-6 text-white" />
            <PawPrint className="absolute bottom-10 right-32 h-10 w-10 -rotate-12 text-white" />
            <Bone className="absolute bottom-40 left-[40%] h-8 w-8 rotate-90 text-white" />
        </div>
    );
}

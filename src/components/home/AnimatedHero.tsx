"use client";

import { useState, useEffect } from "react";

export default function AnimatedHero() {
    const words = ["Collaborate", "Innovate", "Create", "Deploy", "Scale"];
    const [wordIndex, setWordIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex((prev) => (prev + 1) % words.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Where developers{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                    {words[wordIndex]}
                </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                The next-generation platform for collaborative development. Build, deploy, and scale
                your projects with cutting-edge tools and AI-powered workflows.
            </p>
        </div>
    );
}

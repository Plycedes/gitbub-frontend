import { ArrowRight } from "lucide-react";
import AnimatedHero from "@/components/home/AnimatedHero";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";

export default function HomePage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="px-6 pt-20 pb-32">
                <div className="max-w-6xl mx-auto text-center">
                    <AnimatedHero />

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center">
                            Start building today
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-gray-600 hover:border-gray-500 px-8 py-4 rounded-lg font-semibold text-lg transition-colors hover:bg-gray-800">
                            Watch demo
                        </button>
                    </div>

                    <Stats />
                </div>
            </section>

            <Features />
        </div>
    );
}


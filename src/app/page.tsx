import { ArrowRight } from "lucide-react";
import AnimatedHero from "@/components/home/AnimatedHero";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";
import Footer from "@/components/home/Footer";
import Code from "@/components/home/Code";

export default function HomePage() {
    return (
        <div>
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -inset-10 opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                    <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-500"></div>
                </div>
            </div>
            <div className="relative z-10 min-h-screen">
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
                {/* CTA Section */}
                <section className="relative z-10 px-6 py-20 mt-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl font-bold mb-6">
                            Ready to revolutionize your workflow?
                        </h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Join millions of developers who are already building the future with
                            Gitbub.
                        </p>
                        <button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-12 py-4 rounded-lg font-semibold text-xl transition-all duration-200 transform hover:scale-105 hover:shadow-2xl">
                            Get started for free
                        </button>
                    </div>
                </section>
                <Code />
                <Footer />
            </div>
        </div>
    );
}


import { Code, Zap, Shield, Globe } from "lucide-react";
import React from "react";

const Features = () => {
    const features = [
        {
            icon: <Code className="w-8 h-8" />,
            title: "Smart Code Review",
            description:
                "AI-powered code analysis with automated suggestions and security scanning.",
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: "Lightning Deploy",
            description: "Deploy to production in seconds with our edge-optimized infrastructure.",
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Quantum Security",
            description: "Next-gen encryption and zero-trust architecture protecting your code.",
        },
        {
            icon: <Globe className="w-8 h-8" />,
            title: "Global Sync",
            description:
                "Instant synchronization across all devices with conflict-free collaboration.",
        },
    ];

    return (
        <section className="px-6 py-20">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">
                        Built for the{" "}
                        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            future
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400">
                        Experience development like never before with our revolutionary features
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl blur-xl group-hover:blur-lg transition-all duration-300"></div>
                            <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all duration-300 group-hover:transform group-hover:scale-105">
                                <div className="text-purple-400 mb-4 group-hover:text-cyan-400 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

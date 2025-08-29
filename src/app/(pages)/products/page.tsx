"use client";

import React, { useState, useEffect } from "react";
import {
    Code,
    Zap,
    Shield,
    Globe,
    Brain,
    Rocket,
    Database,
    Monitor,
    ArrowRight,
    Check,
    Star,
    Users,
    GitBranch,
    Cloud,
    Activity,
    Lock,
    Cpu,
    Terminal,
    Layers,
    Search,
} from "lucide-react";

const ProductsPage = () => {
    const [activeTab, setActiveTab] = useState<string>("developer");
    const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

    // Animated counter effect
    const [counters, setCounters] = useState({ commits: 0, deploys: 0, users: 0 });

    useEffect(() => {
        const targets = { commits: 1000000, deploys: 250000, users: 50000 };
        const duration = 2000;
        const steps = 60;
        const stepTime = duration / steps;

        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;

            setCounters({
                commits: Math.floor(targets.commits * progress),
                deploys: Math.floor(targets.deploys * progress),
                users: Math.floor(targets.users * progress),
            });

            if (step >= steps) {
                clearInterval(timer);
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, []);

    const productCategories = [
        {
            id: "developer",
            name: "Developer Tools",
            icon: <Code className="w-5 h-5" />,
            description: "Build, test, and deploy with confidence",
        },
        {
            id: "enterprise",
            name: "Enterprise",
            icon: <Shield className="w-5 h-5" />,
            description: "Scale securely across your organization",
        },
        {
            id: "ai",
            name: "AI & Automation",
            icon: <Brain className="w-5 h-5" />,
            description: "Supercharge your workflow with AI",
        },
        {
            id: "infrastructure",
            name: "Infrastructure",
            icon: <Cloud className="w-5 h-5" />,
            description: "Deploy globally with edge computing",
        },
    ];

    const products: any = {
        developer: [
            {
                name: "CodeVault IDE",
                description:
                    "Next-generation integrated development environment with AI-powered assistance.",
                features: [
                    "Real-time collaboration",
                    "AI code completion",
                    "Integrated debugging",
                    "Version control",
                ],
                icon: <Terminal className="w-12 h-12" />,
                price: "Free",
                popular: true,
                gradient: "from-purple-500 to-pink-500",
            },
            {
                name: "Smart Review",
                description:
                    "Automated code review with machine learning insights and security scanning.",
                features: [
                    "Vulnerability detection",
                    "Performance optimization",
                    "Style enforcement",
                    "Team analytics",
                ],
                icon: <Search className="w-12 h-12" />,
                price: "$15/month",
                popular: false,
                gradient: "from-cyan-500 to-blue-500",
            },
            {
                name: "Lightning Deploy",
                description: "Deploy your applications globally in seconds with our edge network.",
                features: ["Global CDN", "Auto-scaling", "Zero downtime", "Preview deployments"],
                icon: <Rocket className="w-12 h-12" />,
                price: "$25/month",
                popular: false,
                gradient: "from-green-500 to-teal-500",
            },
        ],
        enterprise: [
            {
                name: "Enterprise Hub",
                description:
                    "Centralized platform for managing large-scale development across teams.",
                features: [
                    "Team management",
                    "Advanced analytics",
                    "Compliance tools",
                    "Custom integrations",
                ],
                icon: <Users className="w-12 h-12" />,
                price: "Custom",
                popular: true,
                gradient: "from-orange-500 to-red-500",
            },
            {
                name: "Security Suite",
                description:
                    "Comprehensive security solution with threat detection and compliance.",
                features: [
                    "Zero-trust security",
                    "Compliance reporting",
                    "Audit trails",
                    "Risk assessment",
                ],
                icon: <Lock className="w-12 h-12" />,
                price: "$100/month",
                popular: false,
                gradient: "from-purple-500 to-indigo-500",
            },
            {
                name: "Analytics Pro",
                description: "Advanced analytics and insights for development teams and projects.",
                features: [
                    "Performance metrics",
                    "Team productivity",
                    "Custom dashboards",
                    "Predictive insights",
                ],
                icon: <Activity className="w-12 h-12" />,
                price: "$50/month",
                popular: false,
                gradient: "from-pink-500 to-rose-500",
            },
        ],
        ai: [
            {
                name: "AI Copilot",
                description:
                    "Your intelligent coding companion that understands context and suggests solutions.",
                features: ["Code generation", "Bug detection", "Documentation", "Test creation"],
                icon: <Brain className="w-12 h-12" />,
                price: "$20/month",
                popular: true,
                gradient: "from-violet-500 to-purple-500",
            },
            {
                name: "Auto Refactor",
                description:
                    "Automatically improve code quality and performance with AI-driven refactoring.",
                features: [
                    "Performance optimization",
                    "Code modernization",
                    "Dependency updates",
                    "Pattern recognition",
                ],
                icon: <Cpu className="w-12 h-12" />,
                price: "$30/month",
                popular: false,
                gradient: "from-emerald-500 to-green-500",
            },
            {
                name: "Smart Testing",
                description:
                    "AI-powered testing that generates comprehensive test suites automatically.",
                features: [
                    "Test generation",
                    "Coverage analysis",
                    "Regression testing",
                    "Performance testing",
                ],
                icon: <Layers className="w-12 h-12" />,
                price: "$40/month",
                popular: false,
                gradient: "from-amber-500 to-orange-500",
            },
        ],
        infrastructure: [
            {
                name: "Global Edge",
                description:
                    "Deploy applications on our worldwide edge network for maximum performance.",
                features: ["300+ locations", "Auto-scaling", "Load balancing", "DDoS protection"],
                icon: <Globe className="w-12 h-12" />,
                price: "$0.10/GB",
                popular: true,
                gradient: "from-blue-500 to-cyan-500",
            },
            {
                name: "Database Cloud",
                description: "Managed database service with automatic backups and scaling.",
                features: [
                    "Multi-region sync",
                    "Auto-backup",
                    "Query optimization",
                    "Real-time monitoring",
                ],
                icon: <Database className="w-12 h-12" />,
                price: "$35/month",
                popular: false,
                gradient: "from-teal-500 to-green-500",
            },
            {
                name: "Monitoring Suite",
                description:
                    "Complete observability platform with real-time monitoring and alerting.",
                features: [
                    "Real-time metrics",
                    "Custom alerts",
                    "Log aggregation",
                    "Performance insights",
                ],
                icon: <Monitor className="w-12 h-12" />,
                price: "$45/month",
                popular: false,
                gradient: "from-indigo-500 to-blue-500",
            },
        ],
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -inset-10 opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                    <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-500"></div>
                </div>
            </div>

            {/* Header Section */}
            <section className="relative z-10 px-6 pt-20 pb-16">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        Products that{" "}
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                            empower
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12">
                        Discover our suite of cutting-edge development tools designed to accelerate
                        your workflow and scale your projects to new heights.
                    </p>

                    {/* Live Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
                            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                {counters.commits.toLocaleString()}+
                            </div>
                            <div className="text-gray-400 text-sm uppercase tracking-wide">
                                Commits Processed
                            </div>
                        </div>
                        <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
                            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                {counters.deploys.toLocaleString()}+
                            </div>
                            <div className="text-gray-400 text-sm uppercase tracking-wide">
                                Successful Deploys
                            </div>
                        </div>
                        <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
                            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                {counters.users.toLocaleString()}+
                            </div>
                            <div className="text-gray-400 text-sm uppercase tracking-wide">
                                Active Developers
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Categories */}
            <section className="relative z-10 px-6 py-16">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {productCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveTab(category.id)}
                                className={`flex items-center gap-3 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                                    activeTab === category.id
                                        ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                                        : "bg-gray-800/50 border border-gray-700 text-gray-300 hover:border-gray-600 hover:bg-gray-800"
                                }`}
                            >
                                {category.icon}
                                <div className="text-left">
                                    <div className="font-semibold">{category.name}</div>
                                    <div className="text-xs opacity-80">{category.description}</div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Products Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products[activeTab]?.map((product: any, index: number) => (
                            <div
                                key={index}
                                className="group relative"
                                onMouseEnter={() => setHoveredProduct(index)}
                                onMouseLeave={() => setHoveredProduct(null)}
                            >
                                <div
                                    className={`absolute inset-0 bg-gradient-to-r ${product.gradient}/10 rounded-xl blur-xl group-hover:blur-lg transition-all duration-300`}
                                ></div>
                                <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-gray-600 transition-all duration-300 group-hover:transform group-hover:scale-105 h-full flex flex-col">
                                    {product.popular && (
                                        <div className="absolute -top-3 -right-3">
                                            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                                <Star className="w-3 h-3 fill-current" />
                                                Popular
                                            </div>
                                        </div>
                                    )}

                                    <div
                                        className={`text-purple-400 mb-6 group-hover:scale-110 transition-transform duration-300 ${
                                            hoveredProduct === index ? "animate-pulse" : ""
                                        }`}
                                    >
                                        {product.icon}
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                                    <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                                        {product.description}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        {product.features.map((feature: any, idx: number) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                                                <span className="text-sm text-gray-300">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                            {product.price}
                                        </div>
                                        <button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 flex items-center gap-2">
                                            Get Started
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Integration Section */}
            <section className="relative z-10 px-6 py-20">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-500"></div>

                        <h2 className="text-4xl font-bold mb-6">
                            Seamless{" "}
                            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                Integration
                            </span>
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
                            All our products work together seamlessly, creating a unified
                            development experience that scales with your team.
                        </p>

                        <div className="grid md:grid-cols-3 gap-8 mb-12">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Zap className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">One-Click Setup</h3>
                                <p className="text-gray-400 text-sm">
                                    Get started with all products in minutes, not hours.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <GitBranch className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">Universal API</h3>
                                <p className="text-gray-400 text-sm">
                                    Single API to access all features across products.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Shield className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">Unified Security</h3>
                                <p className="text-gray-400 text-sm">
                                    Enterprise-grade security across all products.
                                </p>
                            </div>
                        </div>

                        <button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 hover:shadow-2xl">
                            View All Integrations
                        </button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative z-10 px-6 py-20">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        Ready to transform your development workflow?
                    </h2>
                    <p className="text-xl text-gray-400 mb-8">
                        Start with any product and expand your toolkit as you grow. All plans
                        include 30-day free trial.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center">
                            Start Free Trial
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="border border-gray-600 hover:border-gray-500 px-8 py-4 rounded-lg font-semibold text-lg transition-colors hover:bg-gray-800">
                            Schedule Demo
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProductsPage;

import { Globe, Zap, Shield } from "lucide-react";

const FeaturesSection = () => {
    const features = [
        {
            icon: Globe,
            title: "Global Collaboration",
            description:
                "Connect with developers from around the world and work together on projects that matter.",
            gradient: "from-blue-500 to-purple-600",
        },
        {
            icon: Zap,
            title: "Lightning Fast",
            description:
                "Optimized infrastructure ensures your code is accessible and deployable in seconds.",
            gradient: "from-yellow-500 to-orange-600",
        },
        {
            icon: Shield,
            title: "Secure by Design",
            description:
                "Advanced security scanning and vulnerability detection keep your projects safe.",
            gradient: "from-green-500 to-teal-600",
        },
    ];

    return (
        <section className="bg-gray-800 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Why Choose Open Source?</h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Open source development accelerates innovation and creates better software
                        through transparency and collaboration.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-gray-900 rounded-xl p-8 hover:transform hover:scale-105 transition-all duration-300 border border-gray-700 hover:border-purple-500"
                        >
                            <div
                                className={`w-16 h-16 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6`}
                            >
                                <feature.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-semibold text-white mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;

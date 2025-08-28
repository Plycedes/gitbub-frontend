import { ArrowRight, ExternalLink, Star, GitFork } from "lucide-react";

const TrendingProjects = () => {
    const projects = [
        {
            name: "react-native-vision",
            description: "Advanced computer vision library for React Native applications",
            language: "TypeScript",
            stars: 15420,
            forks: 2341,
            languageColor: "bg-blue-500",
        },
        {
            name: "quantum-algorithms",
            description: "Implementation of quantum computing algorithms in Python",
            language: "Python",
            stars: 8932,
            forks: 1567,
            languageColor: "bg-yellow-500",
        },
        {
            name: "blockchain-validator",
            description: "High-performance blockchain validation and consensus engine",
            language: "Rust",
            stars: 12045,
            forks: 1893,
            languageColor: "bg-orange-500",
        },
    ];

    return (
        <section className="bg-gray-900 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-12">
                    <h2 className="text-4xl font-bold text-white">Trending Projects</h2>
                    <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold">
                        View All <ArrowRight size={20} />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-xl font-semibold text-purple-400 group-hover:text-purple-300">
                                    {project.name}
                                </h3>
                                <ExternalLink
                                    size={18}
                                    className="text-gray-500 group-hover:text-purple-400"
                                />
                            </div>

                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`w-3 h-3 rounded-full ${project.languageColor}`}
                                        ></div>
                                        <span className="text-gray-400 text-sm">
                                            {project.language}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Star size={16} />
                                        <span className="text-sm">
                                            {project.stars.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <GitFork size={16} />
                                        <span className="text-sm">
                                            {project.forks.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrendingProjects;

import { Code, GitFork, Star, Users } from "lucide-react";

const StatsSection = () => {
    const stats = [
        { icon: Code, value: "100M+", label: "Repositories", color: "text-blue-400" },
        { icon: Users, value: "73M+", label: "Developers", color: "text-green-400" },
        { icon: GitFork, value: "28M+", label: "Forks", color: "text-purple-400" },
        { icon: Star, value: "420M+", label: "Stars", color: "text-yellow-400" },
    ];

    return (
        <section className="bg-gray-900 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="flex justify-center mb-4">
                                <stat.icon className={`w-12 h-12 ${stat.color}`} />
                            </div>
                            <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                                {stat.value}
                            </div>
                            <div className="text-gray-400 text-lg">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;

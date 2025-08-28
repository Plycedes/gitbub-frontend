import { Difficulty, Language, ViewMode } from "@/app/repositories/page";
import { CheckCircle, Star, GitFork, AlertCircle, Clock, ExternalLink } from "lucide-react";

export interface Repository {
    owner: string;
    name: string;
    description: string;
    language: Exclude<Language, "All Languages">;
    stars: number;
    forks: number;
    openIssues: number;
    topics: string[];
    lastUpdated: string;
    difficulty: Difficulty;
    hasGoodFirstIssues: boolean;
}

// ================== Props ==================

interface RepositoryCardProps {
    repo: Repository;
    viewMode: ViewMode;
}

const RepositoryCard: React.FC<RepositoryCardProps> = ({ repo, viewMode }) => {
    const getLanguageColor = (language: Language) => {
        const colors: Record<Language, string> = {
            JavaScript: "bg-yellow-500",
            TypeScript: "bg-blue-500",
            Python: "bg-green-500",
            Java: "bg-orange-500",
            Go: "bg-cyan-500",
            Rust: "bg-orange-600",
            "C++": "bg-pink-500",
            PHP: "bg-purple-500",
            Ruby: "bg-red-500",
            "All Languages": "bg-red-500",
        };
        return colors[language] || "bg-gray-500";
    };

    const getDifficultyColor = (level: Difficulty) => {
        const colors = {
            Beginner: "text-green-400 bg-green-400/10",
            Intermediate: "text-yellow-400 bg-yellow-400/10",
            Advanced: "text-red-400 bg-red-400/10",
        };
        return colors[level] || "text-gray-400 bg-gray-400/10";
    };

    if (viewMode === "list") {
        return (
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 group">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-semibold text-purple-400 group-hover:text-purple-300 cursor-pointer">
                                {repo.owner}/{repo.name}
                            </h3>
                            <span
                                className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(
                                    repo.difficulty
                                )}`}
                            >
                                {repo.difficulty}
                            </span>
                            {repo.hasGoodFirstIssues && (
                                <span className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full flex items-center gap-1">
                                    <CheckCircle size={12} />
                                    Good First Issues
                                </span>
                            )}
                        </div>

                        <p className="text-gray-400 mb-4 leading-relaxed">{repo.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {repo.topics.map((topic, index) => (
                                <span
                                    key={index}
                                    className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-sm hover:bg-purple-600 hover:text-white cursor-pointer transition-colors"
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-6 text-gray-500 text-sm">
                            <div className="flex items-center gap-2">
                                <div
                                    className={`w-3 h-3 rounded-full ${getLanguageColor(
                                        repo.language
                                    )}`}
                                ></div>
                                <span>{repo.language}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Star size={16} />
                                <span>{repo.stars.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <GitFork size={16} />
                                <span>{repo.forks.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <AlertCircle size={16} />
                                <span>{repo.openIssues} issues</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock size={16} />
                                <span>Updated {repo.lastUpdated}</span>
                            </div>
                        </div>
                    </div>

                    <button className="ml-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2">
                        <ExternalLink size={16} />
                        View
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 group hover:transform hover:scale-105">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    <span
                        className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(
                            repo.difficulty
                        )}`}
                    >
                        {repo.difficulty}
                    </span>
                    {repo.hasGoodFirstIssues && (
                        <span className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full flex items-center gap-1">
                            <CheckCircle size={12} />
                            Good First
                        </span>
                    )}
                </div>
                <ExternalLink
                    size={18}
                    className="text-gray-500 group-hover:text-purple-400 cursor-pointer"
                />
            </div>

            <h3 className="text-lg font-semibold text-purple-400 group-hover:text-purple-300 mb-2 cursor-pointer">
                {repo.owner}/{repo.name}
            </h3>

            <p className="text-gray-400 mb-4 leading-relaxed text-sm">{repo.description}</p>

            <div className="flex flex-wrap gap-1 mb-4">
                {repo.topics.slice(0, 3).map((topic, index) => (
                    <span
                        key={index}
                        className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs hover:bg-purple-600 hover:text-white cursor-pointer transition-colors"
                    >
                        {topic}
                    </span>
                ))}
                {repo.topics.length > 3 && (
                    <span className="px-2 py-1 text-gray-400 text-xs">
                        +{repo.topics.length - 3} more
                    </span>
                )}
            </div>

            <div className="flex items-center justify-between text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                    <div
                        className={`w-3 h-3 rounded-full ${getLanguageColor(repo.language)}`}
                    ></div>
                    <span>{repo.language}</span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                        <Star size={14} />
                        <span>
                            {repo.stars > 1000 ? `${(repo.stars / 1000).toFixed(1)}k` : repo.stars}
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{repo.openIssues}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RepositoryCard;

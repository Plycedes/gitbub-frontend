import React from "react";
import { ExternalLink as LinkIcon, Star, GitBranch, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const RepositoriesTab = () => {
    const repositories = [
        {
            name: "ai-code-review",
            description: "ML-powered code review assistant with GPT integration",
            language: "Python",
            stars: 1247,
            forks: 89,
            updated: "2 hours ago",
            isPrivate: false,
        },
        {
            name: "codevault-cli",
            description: "Command-line interface for CodeVault platform",
            language: "TypeScript",
            stars: 856,
            forks: 34,
            updated: "1 day ago",
            isPrivate: false,
        },
        {
            name: "cloud-deploy",
            description: "Serverless deployment platform with auto-scaling",
            language: "Go",
            stars: 423,
            forks: 67,
            updated: "3 days ago",
            isPrivate: false,
        },
        {
            name: "personal-configs",
            description: "My dotfiles and development environment setup",
            language: "Shell",
            stars: 234,
            forks: 12,
            updated: "1 week ago",
            isPrivate: false,
        },
        {
            name: "secret-project",
            description: "Stealth mode startup project",
            language: "TypeScript",
            stars: 0,
            forks: 0,
            updated: "2 weeks ago",
            isPrivate: true,
        },
        {
            name: "ml-experiments",
            description: "Machine learning experiments and research projects",
            language: "Python",
            stars: 567,
            forks: 23,
            updated: "3 weeks ago",
            isPrivate: false,
        },
    ];

    const router = useRouter();

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Repositories</h2>
                <button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    New
                </button>
            </div>

            <div className="grid gap-4">
                {repositories.map((repo, index) => (
                    <div
                        key={index}
                        className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <h3
                                        className="text-lg font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                                        onClick={() =>
                                            router.push(`/repositories/sanji/${repo.name}`)
                                        }
                                    >
                                        {repo.name}
                                    </h3>

                                    {repo.isPrivate && (
                                        <span className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded">
                                            Private
                                        </span>
                                    )}
                                </div>
                                <p className="text-gray-400 text-sm mb-3">{repo.description}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                                        {repo.language}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4" />
                                        {repo.stars}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <GitBranch className="w-4 h-4" />
                                        {repo.forks}
                                    </div>
                                    <span>Updated {repo.updated}</span>
                                </div>
                            </div>
                            <button className="px-3 py-1 border border-gray-600 hover:border-gray-500 rounded text-sm transition-colors">
                                <Star className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RepositoriesTab;

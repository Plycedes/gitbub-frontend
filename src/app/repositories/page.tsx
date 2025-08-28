"use client";

import React, { useState } from "react";
import SearchFilterHeader from "@/components/repositories/SearchAndFilter";
import RepositoryCard from "@/components/repositories/RepositoryCard";
import StatsBanner from "@/components/repositories/StatsBanner";
import { Repository } from "@/components/repositories/RepositoryCard";

export type ViewMode = "grid" | "list";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type Language =
    | "All Languages"
    | "JavaScript"
    | "TypeScript"
    | "Python"
    | "Java"
    | "Go"
    | "Rust"
    | "C++"
    | "PHP"
    | "Ruby";

const RepositoriesPage = () => {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [selectedLanguage, setSelectedLanguage] = useState<Language>("All Languages");
    const [selectedSort, setSelectedSort] = useState<string>("Most Stars");
    const [viewMode, setViewMode] = useState<ViewMode>("grid");

    // Mock repository data
    const repositories: Repository[] = [
        {
            owner: "facebook",
            name: "react",
            description:
                "The library for web and native user interfaces. Perfect for beginners to learn modern web development.",
            language: "JavaScript",
            stars: 228000,
            forks: 46500,
            openIssues: 892,
            topics: ["javascript", "react", "frontend", "ui", "library"],
            lastUpdated: "2 hours ago",
            difficulty: "Beginner",
            hasGoodFirstIssues: true,
        },
        {
            owner: "microsoft",
            name: "vscode",
            description:
                "Visual Studio Code editor. Great project for learning about desktop applications and TypeScript.",
            language: "TypeScript",
            stars: 162000,
            forks: 28700,
            openIssues: 5234,
            topics: ["editor", "typescript", "electron", "ide"],
            lastUpdated: "4 hours ago",
            difficulty: "Intermediate",
            hasGoodFirstIssues: true,
        },
        {
            owner: "tensorflow",
            name: "tensorflow",
            description:
                "An end-to-end open source machine learning platform for advanced practitioners.",
            language: "Python",
            stars: 185000,
            forks: 74200,
            openIssues: 2103,
            topics: ["machine-learning", "deep-learning", "neural-networks", "ai"],
            lastUpdated: "1 day ago",
            difficulty: "Advanced",
            hasGoodFirstIssues: false,
        },
        {
            owner: "golang",
            name: "go",
            description:
                "The Go programming language implementation. Great for systems programming enthusiasts.",
            language: "Go",
            stars: 123000,
            forks: 17500,
            openIssues: 8934,
            topics: ["go", "golang", "programming-language", "systems"],
            lastUpdated: "6 hours ago",
            difficulty: "Intermediate",
            hasGoodFirstIssues: true,
        },
        {
            owner: "rust-lang",
            name: "rust",
            description:
                "Empowering everyone to build reliable and efficient software with memory safety.",
            language: "Rust",
            stars: 97000,
            forks: 12600,
            openIssues: 9784,
            topics: ["rust", "systems-programming", "memory-safety", "performance"],
            lastUpdated: "3 hours ago",
            difficulty: "Advanced",
            hasGoodFirstIssues: true,
        },
        {
            owner: "nodejs",
            name: "node",
            description: "Node.js JavaScript runtime built on Chrome's V8 JavaScript engine.",
            language: "JavaScript",
            stars: 107000,
            forks: 29300,
            openIssues: 1876,
            topics: ["nodejs", "javascript", "runtime", "server"],
            lastUpdated: "5 hours ago",
            difficulty: "Intermediate",
            hasGoodFirstIssues: true,
        },
    ];

    const filteredRepos = repositories.filter((repo) => {
        const matchesSearch =
            repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            repo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            repo.owner.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesLanguage =
            selectedLanguage === "All Languages" || repo.language === selectedLanguage;
        return matchesSearch && matchesLanguage;
    });

    return (
        <div className="min-h-screen bg-transparent">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Public Repositories
                        </h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Discover amazing open source projects and start contributing to the
                            global developer community.
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Banner */}
            <StatsBanner totalRepos={45672} totalIssues={128943} activeContributors={23456} />

            {/* Search and Filters */}
            <SearchFilterHeader
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedLanguage={selectedLanguage}
                setSelectedLanguage={setSelectedLanguage}
                selectedSort={selectedSort}
                setSelectedSort={setSelectedSort}
                viewMode={viewMode}
                setViewMode={setViewMode}
            />

            {/* Results */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-white">
                        {filteredRepos.length} repositories found
                    </h2>
                    <div className="text-gray-400">Sorted by {selectedSort}</div>
                </div>

                {/* Repository Grid/List */}
                <div
                    className={
                        viewMode === "grid"
                            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                            : "space-y-4"
                    }
                >
                    {filteredRepos.map((repo, index) => (
                        <RepositoryCard key={index} repo={repo} viewMode={viewMode} />
                    ))}
                </div>

                {/* Load More Button */}
                <div className="text-center mt-12">
                    <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors duration-300">
                        Load More Repositories
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RepositoriesPage;

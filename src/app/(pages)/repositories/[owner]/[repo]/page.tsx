"use client";

import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
    GitBranch,
    Star,
    GitFork,
    Eye,
    Code,
    GitPullRequest,
    AlertCircle,
    Settings,
    Shield,
    BarChart3,
    Users,
    Bookmark,
    Download,
    Share,
} from "lucide-react";
import { useParams } from "next/navigation";
import FileBrowser, { FileBrowserProps } from "@/components/repo/FileBrowser";

interface RepositoryPageProps {
    params: {
        repo: string;
    };
}

// Mock repository data - replace with actual API call
const mockRepoData = {
    name: "awesome-project",
    owner: "john-doe",
    description: "A revolutionary web application built with modern technologies",
    isPrivate: false,
    language: "TypeScript",
    stars: 1247,
    forks: 89,
    watchers: 32,
    openIssues: 12,
    pullRequests: 5,
    branches: 8,
    contributors: 15,
    lastCommit: "2 hours ago",
    license: "MIT",
};

const RepositoryPage: React.FC<RepositoryPageProps> = () => {
    const params = useParams();
    const repo = params.repo;
    const owner = params.owner;

    const navItems = [
        { icon: Code, label: "Code", href: `/repositories/${owner}/${repo}`, active: true },
        {
            icon: GitPullRequest,
            label: "Pull Requests",
            href: `/repositories/${owner}/${repo}/pulls`,
            count: mockRepoData.pullRequests,
        },
        {
            icon: AlertCircle,
            label: "Issues",
            href: `/repositories/${owner}/${repo}/issues`,
            count: mockRepoData.openIssues,
        },
        {
            icon: Users,
            label: "Contributors",
            href: `/repositories/${owner}/${repo}/contributors`,
            count: mockRepoData.contributors,
        },
        { icon: BarChart3, label: "Insights", href: `/repositories/${owner}/${repo}/insights` },
        { icon: Settings, label: "Settings", href: `/repositories/${owner}/${repo}/settings` },
    ];

    const repoData: FileBrowserProps = {
        repoName: "awesome-project",
        repoOwner: "john-doe",
        branch: "main",
        currentPath: "/",
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Repository Header */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="py-6">
                        {/* Repository Title & Stats */}
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                            <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                    <Bookmark className="h-5 w-5 text-gray-400" />
                                    <Link
                                        href={`/users/${mockRepoData.owner}`}
                                        className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                                    >
                                        {mockRepoData.owner}
                                    </Link>
                                    <span className="text-gray-400">/</span>
                                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {mockRepoData.name}
                                    </h1>
                                    <span
                                        className={`px-2 py-1 text-xs rounded-full border ${
                                            mockRepoData.isPrivate
                                                ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
                                                : "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
                                        }`}
                                    >
                                        {mockRepoData.isPrivate ? "Private" : "Public"}
                                    </span>
                                </div>

                                {mockRepoData.description && (
                                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                                        {mockRepoData.description}
                                    </p>
                                )}

                                {/* Repository Stats */}
                                <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                                    <div className="flex items-center space-x-1">
                                        <div className={`w-3 h-3 rounded-full bg-blue-500`}></div>
                                        <span>{mockRepoData.language}</span>
                                    </div>
                                    <button className="flex items-center space-x-1 hover:text-gray-900 dark:hover:text-gray-200">
                                        <Star className="h-4 w-4" />
                                        <span>{mockRepoData.stars.toLocaleString()}</span>
                                    </button>
                                    <button className="flex items-center space-x-1 hover:text-gray-900 dark:hover:text-gray-200">
                                        <GitFork className="h-4 w-4" />
                                        <span>{mockRepoData.forks.toLocaleString()}</span>
                                    </button>
                                    <div className="flex items-center space-x-1">
                                        <Eye className="h-4 w-4" />
                                        <span>{mockRepoData.watchers.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                                <button className="flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                    <Eye className="h-4 w-4" />
                                    <span>Watch</span>
                                </button>
                                <button className="flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                    <GitFork className="h-4 w-4" />
                                    <span>Fork</span>
                                </button>
                                <button className="flex items-center space-x-2 px-3 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                                    <Star className="h-4 w-4" />
                                    <span>Star</span>
                                </button>
                                <div className="relative">
                                    <button className="flex items-center space-x-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                        <Download className="h-4 w-4" />
                                        <span>Code</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Repository Navigation */}
                        <nav className="border-b border-gray-200 dark:border-gray-700 -mb-px">
                            <div className="flex space-x-8 overflow-x-auto">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className={`flex items-center space-x-2 py-3 border-b-2 text-sm font-medium whitespace-nowrap ${
                                                item.active
                                                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                                                    : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600"
                                            } transition-colors`}
                                        >
                                            <Icon className="h-4 w-4" />
                                            <span>{item.label}</span>
                                            {item.count !== undefined && (
                                                <span
                                                    className={`px-2 py-0.5 text-xs rounded-full ${
                                                        item.active
                                                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                                                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                                                    }`}
                                                >
                                                    {item.count}
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Main Content Column */}
                    <div className="lg:col-span-3">
                        {/* Branch & File Actions */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center space-x-4">
                                    <button className="flex items-center space-x-2 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                        <GitBranch className="h-4 w-4" />
                                        <span>main</span>
                                    </button>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        {mockRepoData.branches} branches
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                                        <span>Add file</span>
                                    </button>
                                    <button className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                                        <Download className="h-4 w-4" />
                                        <span>Code</span>
                                    </button>
                                </div>
                            </div>

                            {/* File Browser Placeholder */}
                            <div className="p-4">
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                        Latest commit • {mockRepoData.lastCommit}
                                    </div>

                                    {/* This is where the file browser component would go */}
                                    {/* <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-8 text-center">
                                        <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                            File Browser Component
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            This is where the file tree and code viewer will be
                                            implemented
                                        </p>
                                    </div> */}
                                    <FileBrowser
                                        repoName={repoData.repoName}
                                        repoOwner={repoData.repoOwner}
                                        branch={repoData.branch}
                                        currentPath={repoData.currentPath}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* README Section Placeholder */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    README.md
                                </h2>
                            </div>
                            <div className="p-4">
                                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-8 text-center">
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                        README Content
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Rendered markdown content will appear here
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="space-y-6">
                            {/* About Section */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                                    About
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    {mockRepoData.description}
                                </p>

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            Stars
                                        </span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {mockRepoData.stars.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            Watching
                                        </span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {mockRepoData.watchers}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            Forks
                                        </span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {mockRepoData.forks}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Language Stats */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                                    Languages
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                            <span className="text-gray-900 dark:text-white">
                                                TypeScript
                                            </span>
                                        </div>
                                        <span className="text-gray-600 dark:text-gray-400">
                                            78.5%
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                                            <span className="text-gray-900 dark:text-white">
                                                JavaScript
                                            </span>
                                        </div>
                                        <span className="text-gray-600 dark:text-gray-400">
                                            15.2%
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                            <span className="text-gray-900 dark:text-white">
                                                CSS
                                            </span>
                                        </div>
                                        <span className="text-gray-600 dark:text-gray-400">
                                            6.3%
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Releases */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                                        Releases
                                    </h3>
                                    <Link
                                        href={`/repositories/${repo}/releases`}
                                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        View all
                                    </Link>
                                </div>
                                <div className="text-sm">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            v2.1.0
                                        </span>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 text-xs">
                                        Latest release • 3 days ago
                                    </p>
                                </div>
                            </div>

                            {/* Contributors */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                                        Contributors
                                    </h3>
                                    <span className="text-xs text-gray-600 dark:text-gray-400">
                                        {mockRepoData.contributors}
                                    </span>
                                </div>
                                <div className="flex -space-x-2">
                                    {[...Array(Math.min(mockRepoData.contributors, 8))].map(
                                        (_, i) => (
                                            <div
                                                key={i}
                                                className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-white text-xs font-medium"
                                            >
                                                {String.fromCharCode(65 + i)}
                                            </div>
                                        )
                                    )}
                                    {mockRepoData.contributors > 8 && (
                                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 text-xs">
                                            +{mockRepoData.contributors - 8}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* License */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                    License
                                </h3>
                                <div className="flex items-center space-x-2">
                                    <Shield className="h-4 w-4 text-green-500" />
                                    <span className="text-sm text-gray-900 dark:text-white font-medium">
                                        {mockRepoData.license} License
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RepositoryPage;

"use client";

import React, { useState, useEffect } from "react";
import {
    MapPin,
    ExternalLink as LinkIcon,
    Calendar,
    Star,
    Users,
    Building,
    Code,
    BookOpen,
    Activity,
    GitCommit,
    MessageCircle,
    Share,
    Eye,
} from "lucide-react";
import ActivityTab from "@/components/profile/Activity";
import OverviewTab from "@/components/profile/Overview";
import RepositoriesTab from "@/components/profile/Repositories";

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState("overview");
    const [readmeContent, setReadmeContent] = useState("");
    const [isFollowing, setIsFollowing] = useState(false);

    // Mock README content
    useEffect(() => {
        const mockReadme = `# Hello, I'm Alex Chen 👋

## 🚀 About Me
I'm a passionate full-stack developer with 8+ years of experience building scalable web applications and developer tools. Currently working at TechCorp as a Senior Software Engineer, focusing on cloud infrastructure and AI-powered development tools.

## 🛠️ Tech Stack
- **Languages:** TypeScript, Python, Rust, Go
- **Frontend:** React, Next.js, Vue.js, Svelte
- **Backend:** Node.js, FastAPI, PostgreSQL, Redis
- **Cloud:** AWS, Docker, Kubernetes, Terraform
- **AI/ML:** TensorFlow, PyTorch, OpenAI API

## 🌟 Featured Projects
- **[CodeVault CLI](https://github.com/alexchen/codevault-cli)** - Command-line tool for managing repositories
- **[AI Code Review](https://github.com/alexchen/ai-review)** - ML-powered code review assistant
- **[Cloud Deploy](https://github.com/alexchen/cloud-deploy)** - One-click deployment platform

## 📊 GitHub Stats
- 🔥 **500+** commits this year
- ⭐ **2.3K** total stars earned
- 🍴 **156** repositories forked
- 👥 **89** open source contributors

## 🎯 Current Focus
Working on next-generation development tools that leverage AI to make coding more efficient and enjoyable. Always excited to collaborate on innovative projects!

## 📫 Let's Connect
Feel free to reach out if you want to collaborate on interesting projects or just chat about tech!

---
*"The best way to predict the future is to create it."* - Peter Drucker`;

        setReadmeContent(mockReadme);
    }, []);

    const stats = [
        { label: "Repositories", value: "127", icon: <BookOpen className="w-5 h-5" /> },
        { label: "Followers", value: "2.1K", icon: <Users className="w-5 h-5" /> },
        { label: "Following", value: "156", icon: <Eye className="w-5 h-5" /> },
        { label: "Stars", value: "3.2K", icon: <Star className="w-5 h-5" /> },
    ];

    return (
        <div className="min-h-screen bg-transparent text-white">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -inset-10 opacity-20">
                    <div className="absolute top-30 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                    <div className="absolute top-5 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                    <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-500"></div>
                </div>
            </div>

            <div className="relative z-10 px-6 py-8">
                <div className="max-w-7xl mx-auto">
                    {/* Profile Header */}
                    <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 mb-8">
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Avatar and Basic Info */}
                            <div className="flex flex-col items-center lg:items-start">
                                <div className="relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
                                        alt="Alex Chen"
                                        className="w-32 h-32 rounded-full border-4 border-gradient-to-r from-purple-500 to-cyan-500 p-1"
                                    />
                                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-2 border-gray-900 rounded-full"></div>
                                </div>

                                <div className="text-center lg:text-left mt-6">
                                    <h1 className="text-3xl font-bold mb-2">Alex Chen</h1>
                                    <p className="text-gray-400 mb-4">@alexchen</p>

                                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
                                        <div className="flex items-center gap-2">
                                            <Building className="w-4 h-4" />
                                            TechCorp
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            San Francisco, CA
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <LinkIcon className="w-4 h-4" />
                                            <a
                                                href="#"
                                                className="text-cyan-400 hover:text-cyan-300"
                                            >
                                                alexchen.dev
                                            </a>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            Joined March 2019
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        <button
                                            onClick={() => setIsFollowing(!isFollowing)}
                                            className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                                                isFollowing
                                                    ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                                                    : "bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
                                            }`}
                                        >
                                            {isFollowing ? "Following" : "Follow"}
                                        </button>
                                        <button className="px-4 py-2 border border-gray-600 hover:border-gray-500 rounded-lg font-medium transition-colors">
                                            <MessageCircle className="w-4 h-4" />
                                        </button>
                                        <button className="px-4 py-2 border border-gray-600 hover:border-gray-500 rounded-lg font-medium transition-colors">
                                            <Share className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="flex-1">
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="text-center lg:text-left">
                                            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                                                <div className="text-purple-400">{stat.icon}</div>
                                                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                                    {stat.value}
                                                </span>
                                            </div>
                                            <div className="text-gray-400 text-sm">
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bio */}
                                <div className="bg-gray-900/50 rounded-xl p-6">
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <Code className="w-5 h-5 text-purple-400" />
                                        About
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        Passionate full-stack developer building the future of
                                        developer tools. Love working with AI, cloud infrastructure,
                                        and creating tools that make developers more productive.
                                        Always learning, always building. 🚀
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex flex-wrap gap-1 mb-8 bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-2">
                        {[
                            {
                                id: "overview",
                                label: "Overview",
                                icon: <Activity className="w-4 h-4" />,
                            },
                            {
                                id: "repositories",
                                label: "Repositories",
                                icon: <BookOpen className="w-4 h-4" />,
                            },
                            {
                                id: "activity",
                                label: "Activity",
                                icon: <GitCommit className="w-4 h-4" />,
                            },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                    activeTab === tab.id
                                        ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                                        : "text-gray-400 hover:text-white hover:bg-gray-700"
                                }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    {activeTab === "overview" && <OverviewTab readmeContent={readmeContent} />}
                    {activeTab === "repositories" && <RepositoriesTab />}
                    {activeTab === "activity" && <ActivityTab />}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

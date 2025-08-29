import React, { useEffect, useState } from "react";
import {
    ExternalLink as LinkIcon,
    Star,
    GitBranch,
    BookOpen,
    Activity,
    GitCommit,
    GitPullRequest,
    GitMerge,
    Edit3,
    ChevronDown,
} from "lucide-react";

// Overview Component
const OverviewTab = ({ readmeContent }: any) => {
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [showYearDropdown, setShowYearDropdown] = useState(false);
    const [heatmapData, setHeatmapData] = useState<any[]>([]);
    const [totalContributions, setTotalContributions] = useState(0);

    const availableYears = [2024, 2023, 2022, 2021, 2020];

    useEffect(() => {
        const data = generateHeatmapData(selectedYear);
        setHeatmapData(data);
        setTotalContributions(data.reduce((sum, day) => sum + day.activity, 0));
    }, [selectedYear]);

    // Generate heatmap data for selected year
    const generateHeatmapData = (year: any) => {
        const data = [];
        const startDate: any = new Date(year, 0, 1);
        const endDate = new Date(year, 11, 31);

        for (let d: any = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
            const activity = Math.random() > 0.7 ? Math.floor(Math.random() * 10) + 1 : 0;
            data.push({
                date: new Date(d).toISOString().split("T")[0],
                activity: activity,
                day: d.getDay(),
                week: Math.floor((d - startDate) / (7 * 24 * 60 * 60 * 1000)),
            });
        }
        return data;
    };

    const getActivityColor = (activity: number) => {
        if (activity === 0) return "bg-gray-800 border-gray-700";
        if (activity <= 2) return "bg-emerald-900 border-emerald-800";
        if (activity <= 5) return "bg-emerald-700 border-emerald-600";
        if (activity <= 8) return "bg-emerald-500 border-emerald-400";
        return "bg-emerald-400 border-emerald-300";
    };

    const recentActivities = [
        {
            type: "commit",
            icon: <GitCommit className="w-4 h-4" />,
            action: "Pushed 3 commits to",
            target: "ai-code-review",
            time: "2 hours ago",
            color: "text-green-400",
        },
        {
            type: "pr",
            icon: <GitPullRequest className="w-4 h-4" />,
            action: "Opened pull request in",
            target: "codevault-cli",
            time: "5 hours ago",
            color: "text-blue-400",
        },
        {
            type: "merge",
            icon: <GitMerge className="w-4 h-4" />,
            action: "Merged pull request in",
            target: "cloud-deploy",
            time: "1 day ago",
            color: "text-purple-400",
        },
        {
            type: "star",
            icon: <Star className="w-4 h-4" />,
            action: "Starred",
            target: "react-three-fiber",
            time: "2 days ago",
            color: "text-yellow-400",
        },
        {
            type: "fork",
            icon: <GitBranch className="w-4 h-4" />,
            action: "Forked",
            target: "tensorflow/tensorflow",
            time: "3 days ago",
            color: "text-cyan-400",
        },
        {
            type: "commit",
            icon: <GitCommit className="w-4 h-4" />,
            action: "Pushed 7 commits to",
            target: "personal-website",
            time: "4 days ago",
            color: "text-green-400",
        },
    ];

    const renderReadme = () => {
        return readmeContent
            .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold mb-4 text-white">$1</h1>')
            .replace(
                /^## (.+)$/gm,
                '<h2 class="text-2xl font-semibold mb-3 text-purple-400 mt-6">$1</h2>'
            )
            .replace(
                /^### (.+)$/gm,
                '<h3 class="text-xl font-medium mb-2 text-cyan-400 mt-4">$1</h3>'
            )
            .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
            .replace(/\*(.+?)\*/g, '<em class="text-gray-300 italic">$1</em>')
            .replace(
                /`(.+?)`/g,
                '<code class="bg-gray-800 text-purple-300 px-2 py-1 rounded text-sm">$1</code>'
            )
            .replace(
                /\[(.+?)\]\((.+?)\)/g,
                '<a href="$2" class="text-cyan-400 hover:text-cyan-300 underline">$1</a>'
            )
            .replace(/^- (.+)$/gm, '<li class="text-gray-300 mb-1">$1</li>')
            .replace(/^\d+\. (.+)$/gm, '<li class="text-gray-300 mb-1">$1</li>')
            .replace(/\n/g, "<br/>");
    };

    return (
        <div className="space-y-8">
            {/* README Section */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-purple-400" />
                        README.md
                    </h2>
                    <button className="text-gray-400 hover:text-white transition-colors">
                        <Edit3 className="w-4 h-4" />
                    </button>
                </div>
                <div
                    className="prose prose-invert max-w-none text-gray-300 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: renderReadme() }}
                />
            </div>

            {/* Contribution Heatmap Section */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Activity className="w-5 h-5 text-purple-400" />
                        Contribution Activity
                    </h2>

                    {/* Year Filter */}
                    <div className="relative">
                        <button
                            onClick={() => setShowYearDropdown(!showYearDropdown)}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded-lg text-sm transition-colors"
                        >
                            {selectedYear}
                            <ChevronDown className="w-4 h-4" />
                        </button>

                        {showYearDropdown && (
                            <div className="absolute right-0 top-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-10 min-w-[120px]">
                                {availableYears.map((year) => (
                                    <button
                                        key={year}
                                        onClick={() => {
                                            setSelectedYear(year);
                                            setShowYearDropdown(false);
                                        }}
                                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-700 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                                            selectedYear === year
                                                ? "bg-purple-600 text-white"
                                                : "text-gray-300"
                                        }`}
                                    >
                                        {year}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="mb-6">
                    <div className="text-sm text-gray-400 mb-4">
                        <span className="font-medium text-white">{totalContributions}</span>{" "}
                        contributions in {selectedYear}
                    </div>

                    {/* Heatmap Grid */}
                    <div className="overflow-x-auto pb-4">
                        <div className="grid grid-cols-53 gap-1 min-w-[800px]">
                            {heatmapData.map((day, index) => (
                                <div
                                    key={index}
                                    className={`w-3 h-3 rounded-sm border ${getActivityColor(
                                        day.activity
                                    )} hover:ring-2 hover:ring-purple-400 transition-all cursor-pointer`}
                                    title={`${day.activity} contributions on ${day.date}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>Less</span>
                        <div className="flex items-center gap-2">
                            <span className="mr-2">More</span>
                            <div className="flex gap-1">
                                <div className="w-3 h-3 rounded-sm bg-gray-800 border border-gray-700"></div>
                                <div className="w-3 h-3 rounded-sm bg-emerald-900 border border-emerald-800"></div>
                                <div className="w-3 h-3 rounded-sm bg-emerald-700 border border-emerald-600"></div>
                                <div className="w-3 h-3 rounded-sm bg-emerald-500 border border-emerald-400"></div>
                                <div className="w-3 h-3 rounded-sm bg-emerald-400 border border-emerald-300"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity Section */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <GitCommit className="w-5 h-5 text-purple-400" />
                    Recent Activity
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                    {recentActivities.map((activity, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-700/30 transition-colors border border-gray-700/50"
                        >
                            <div className={`${activity.color} mt-1`}>{activity.icon}</div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm">
                                    <span className="text-gray-300">{activity.action} </span>
                                    <span className="text-cyan-400 font-medium">
                                        {activity.target}
                                    </span>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-full mt-6 py-3 text-sm text-gray-400 hover:text-white border border-gray-700 hover:border-gray-600 rounded-lg transition-colors">
                    Show more activity
                </button>
            </div>
        </div>
    );
};

export default OverviewTab;

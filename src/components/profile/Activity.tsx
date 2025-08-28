import { GitCommit, GitPullRequest, GitMerge, Star, GitBranch } from "lucide-react";

const ActivityTab = () => {
    const activities = [
        {
            type: "commit",
            icon: <GitCommit className="w-5 h-5" />,
            action: "Pushed 3 commits to",
            target: "ai-code-review",
            details: "Fix memory leak in model training pipeline",
            time: "2 hours ago",
            color: "text-green-400",
        },
        {
            type: "pr",
            icon: <GitPullRequest className="w-5 h-5" />,
            action: "Opened pull request in",
            target: "codevault-cli",
            details: "Add support for custom deployment configurations",
            time: "5 hours ago",
            color: "text-blue-400",
        },
        {
            type: "merge",
            icon: <GitMerge className="w-5 h-5" />,
            action: "Merged pull request in",
            target: "cloud-deploy",
            details: "Implement auto-scaling for serverless functions",
            time: "1 day ago",
            color: "text-purple-400",
        },
        {
            type: "star",
            icon: <Star className="w-5 h-5" />,
            action: "Starred",
            target: "react-three-fiber",
            details: "React renderer for Three.js",
            time: "2 days ago",
            color: "text-yellow-400",
        },
        {
            type: "fork",
            icon: <GitBranch className="w-5 h-5" />,
            action: "Forked",
            target: "tensorflow/tensorflow",
            details: "An Open Source Machine Learning Framework",
            time: "3 days ago",
            color: "text-cyan-400",
        },
        {
            type: "commit",
            icon: <GitCommit className="w-5 h-5" />,
            action: "Pushed 7 commits to",
            target: "personal-website",
            details: "Update portfolio with latest projects",
            time: "4 days ago",
            color: "text-green-400",
        },
        {
            type: "pr",
            icon: <GitPullRequest className="w-5 h-5" />,
            action: "Reviewed pull request in",
            target: "open-source/awesome-project",
            details: "Add TypeScript definitions for better DX",
            time: "5 days ago",
            color: "text-blue-400",
        },
        {
            type: "commit",
            icon: <GitCommit className="w-5 h-5" />,
            action: "Pushed 12 commits to",
            target: "ml-experiments",
            details: "Implement new neural network architecture",
            time: "1 week ago",
            color: "text-green-400",
        },
    ];

    return (
        <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Activity Timeline</h2>
            <div className="space-y-6">
                {activities.map((activity, index) => (
                    <div
                        key={index}
                        className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-700/30 transition-colors border-l-2 border-gray-700 hover:border-purple-500"
                    >
                        <div className={`${activity.color} mt-1 p-2 bg-gray-800 rounded-lg`}>
                            {activity.icon}
                        </div>
                        <div className="flex-1">
                            <div className="text-gray-300 mb-1">
                                {activity.action}{" "}
                                <span className="text-cyan-400 font-medium">{activity.target}</span>
                            </div>
                            {activity.details && (
                                <div className="text-sm text-gray-400 mb-2">{activity.details}</div>
                            )}
                            <div className="text-xs text-gray-500">{activity.time}</div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-6 py-3 text-sm text-gray-400 hover:text-white border border-gray-700 hover:border-gray-600 rounded-lg transition-colors">
                Load more activity
            </button>
        </div>
    );
};

export default ActivityTab;

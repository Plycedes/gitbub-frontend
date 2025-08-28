import { Code, AlertCircle, Users } from "lucide-react";

interface StatsBannerProps {
    totalRepos: number;
    totalIssues: number;
    activeContributors: number;
}

const StatsBanner: React.FC<StatsBannerProps> = ({
    totalRepos,
    totalIssues,
    activeContributors,
}) => {
    return (
        <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-b border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="flex items-center justify-center gap-3">
                        <Code className="w-8 h-8 text-purple-400" />
                        <div>
                            <div className="text-2xl font-bold text-white">
                                {totalRepos.toLocaleString()}
                            </div>
                            <div className="text-gray-400">Public Repositories</div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                        <AlertCircle className="w-8 h-8 text-green-400" />
                        <div>
                            <div className="text-2xl font-bold text-white">
                                {totalIssues.toLocaleString()}
                            </div>
                            <div className="text-gray-400">Open Issues</div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                        <Users className="w-8 h-8 text-blue-400" />
                        <div>
                            <div className="text-2xl font-bold text-white">
                                {activeContributors.toLocaleString()}
                            </div>
                            <div className="text-gray-400">Active Contributors</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsBanner;

import { GitBranch, Star } from "lucide-react";
import React from "react";

const Code = () => {
    return (
        <section className="relative z-10 px-6 py-20 mt-20">
            <div className="max-w-6xl mx-auto">
                <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-500"></div>

                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-4">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            </div>
                            <span className="text-gray-400 text-sm">main.tsx</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                            <GitBranch className="w-4 h-4" />
                            <span>main</span>
                            <Star className="w-4 h-4" />
                            <span>1.2k</span>
                        </div>
                    </div>

                    <pre className="text-sm text-gray-300 overflow-x-auto">
                        <code>
                            {`// AI-powered development workflow
                            import { useAI, deploy } from '@codevault/core';

                            export default function SmartApp() {
                            const { optimize, secure } = useAI();
                            
                            const handleDeploy = async () => {
                                const optimized = await optimize(code);
                                const secured = await secure(optimized);
                                
                                return deploy(secured, {
                                edge: true,
                                scaling: 'auto',
                                monitoring: 'realtime'
                                });
                            };
                            
                            return <App onDeploy={handleDeploy} />;
                            }`}
                        </code>
                    </pre>
                </div>
            </div>
        </section>
    );
};

export default Code;

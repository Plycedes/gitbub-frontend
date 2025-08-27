import React from "react";

const Stats = () => {
    const stats = [
        { number: "100M+", label: "Developers" },
        { number: "330M+", label: "Repositories" },
        { number: "28M+", label: "Organizations" },
        { number: "99.9%", label: "Uptime" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
                <div key={index} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                        {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm uppercase tracking-wide">
                        {stat.label}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Stats;

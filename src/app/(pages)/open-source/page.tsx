import CTASection from "@/components/open-source/CTASection";
import FeaturesSection from "@/components/open-source/FeaturesSection";
import HeroSection from "@/components/open-source/HeroSection";
import StatsSection from "@/components/open-source/StatsSection";
import TrendingProjects from "@/components/open-source/TrendingProjects";
import React from "react";

const OpenSourcePage = () => {
    return (
        <div className="min-h-screen bg-gray-900">
            <HeroSection />
            <StatsSection />
            <FeaturesSection />
            <TrendingProjects />
            <CTASection />
        </div>
    );
};

export default OpenSourcePage;

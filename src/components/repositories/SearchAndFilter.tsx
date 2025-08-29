import { Language, ViewMode } from "@/app/(pages)/repositories/page";
import { Grid, List, Search } from "lucide-react";

interface SearchFilterHeaderProps {
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
    selectedLanguage: Language;
    setSelectedLanguage: React.Dispatch<React.SetStateAction<Language>>;
    selectedSort: string;
    setSelectedSort: React.Dispatch<React.SetStateAction<string>>;
    viewMode: ViewMode;
    setViewMode: React.Dispatch<React.SetStateAction<ViewMode>>;
}

const SearchFilterHeader: React.FC<SearchFilterHeaderProps> = ({
    searchTerm,
    setSearchTerm,
    selectedLanguage,
    setSelectedLanguage,
    selectedSort,
    setSelectedSort,
    viewMode,
    setViewMode,
}) => {
    const languages = [
        "All Languages",
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "Go",
        "Rust",
        "C++",
        "PHP",
        "Ruby",
    ];
    const sortOptions = ["Most Stars", "Recently Updated", "Most Forks", "Newest", "Name A-Z"];

    return (
        <div className="bg-gray-800 border-b border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                    {/* Search Bar */}
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search repositories..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        />
                    </div>

                    {/* Filters and View Toggle */}
                    <div className="flex gap-3 items-center">
                        {/* Language Filter */}
                        <select
                            value={selectedLanguage}
                            onChange={(e) => setSelectedLanguage(e.target.value as Language)}
                            className="px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        >
                            {languages.map((lang) => (
                                <option key={lang} value={lang}>
                                    {lang}
                                </option>
                            ))}
                        </select>

                        {/* Sort Filter */}
                        <select
                            value={selectedSort}
                            onChange={(e) => setSelectedSort(e.target.value)}
                            className="px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        >
                            {sortOptions.map((sort) => (
                                <option key={sort} value={sort}>
                                    {sort}
                                </option>
                            ))}
                        </select>

                        {/* View Mode Toggle */}
                        <div className="flex bg-gray-900 border border-gray-600 rounded-lg p-1">
                            <button
                                onClick={() => setViewMode("grid")}
                                className={`p-2 rounded ${
                                    viewMode === "grid"
                                        ? "bg-purple-600 text-white"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <Grid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode("list")}
                                className={`p-2 rounded ${
                                    viewMode === "list"
                                        ? "bg-purple-600 text-white"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchFilterHeader;

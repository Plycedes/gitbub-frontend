import React, { useState } from "react";
import Link from "next/link";
import {
    Folder,
    FileText,
    File,
    Code,
    Image,
    Archive,
    Settings,
    Calendar,
    User,
    GitCommit,
    ChevronRight,
    Download,
    Eye,
    Copy,
    ExternalLink,
    Search,
    Filter,
    MoreHorizontal,
} from "lucide-react";
import { nodeType } from "@/lib/constants";

interface FileItem {
    name: string;
    type: "file" | "dir";
    size?: number;
    lastModified: string;
    lastCommit: {
        message: string;
        author: string;
        hash: string;
        date: string;
    };
    extension?: string;
}

export interface FileBrowserProps {
    repoOwner: string;
    repoName: string;
    branch?: string;
    currentPath?: string;
}

// Mock file data - replace with actual API call
const mockFiles: FileItem[] = [
    {
        name: ".github",
        type: "dir",
        lastModified: "2 days ago",
        lastCommit: {
            message: "Add GitHub workflows for CI/CD",
            author: "john-doe",
            hash: "a1b2c3d",
            date: "2 days ago",
        },
    },
    {
        name: "src",
        type: "dir",
        lastModified: "3 hours ago",
        lastCommit: {
            message: "Refactor authentication module",
            author: "jane-smith",
            hash: "e4f5g6h",
            date: "3 hours ago",
        },
    },
    {
        name: "public",
        type: "dir",
        lastModified: "1 day ago",
        lastCommit: {
            message: "Update favicon and assets",
            author: "mike-wilson",
            hash: "i7j8k9l",
            date: "1 day ago",
        },
    },
    {
        name: ".gitignore",
        type: "file",
        size: 1247,
        extension: "gitignore",
        lastModified: "1 week ago",
        lastCommit: {
            message: "Add more ignore patterns",
            author: "john-doe",
            hash: "m0n1o2p",
            date: "1 week ago",
        },
    },
    {
        name: "package.json",
        type: "file",
        size: 2156,
        extension: "json",
        lastModified: "2 hours ago",
        lastCommit: {
            message: "Update dependencies to latest versions",
            author: "jane-smith",
            hash: "q3r4s5t",
            date: "2 hours ago",
        },
    },
    {
        name: "README.md",
        type: "file",
        size: 4832,
        extension: "md",
        lastModified: "5 days ago",
        lastCommit: {
            message: "Update installation instructions",
            author: "john-doe",
            hash: "u6v7w8x",
            date: "5 days ago",
        },
    },
    {
        name: "tsconfig.json",
        type: "file",
        size: 892,
        extension: "json",
        lastModified: "3 days ago",
        lastCommit: {
            message: "Adjust TypeScript compiler options",
            author: "mike-wilson",
            hash: "y9z0a1b",
            date: "3 days ago",
        },
    },
    {
        name: "yarn.lock",
        type: "file",
        size: 125637,
        extension: "lock",
        lastModified: "2 hours ago",
        lastCommit: {
            message: "Update dependencies to latest versions",
            author: "jane-smith",
            hash: "q3r4s5t",
            date: "2 hours ago",
        },
    },
];

const FileBrowser: React.FC<FileBrowserProps> = ({
    repoOwner,
    repoName,
    branch = "main",
    currentPath = "",
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<"name" | "modified" | "size">("name");
    const [viewMode, setViewMode] = useState<"list" | "tree">("list");

    const getFileIcon = (item: FileItem) => {
        if (item.type === nodeType.dir) {
            return <Folder className="h-4 w-4 text-blue-500" />;
        }

        const extension = item.extension?.toLowerCase();

        switch (extension) {
            case "js":
            case "jsx":
            case "ts":
            case "tsx":
            case "vue":
            case "svelte":
                return <Code className="h-4 w-4 text-yellow-500" />;
            case "json":
            case "yaml":
            case "yml":
            case "toml":
                return <Settings className="h-4 w-4 text-green-500" />;
            case "md":
            case "mdx":
            case "txt":
                return <FileText className="h-4 w-4 text-gray-500" />;
            case "png":
            case "jpg":
            case "jpeg":
            case "gif":
            case "svg":
            case "webp":
                return <Image className="h-4 w-4 text-purple-500" />;
            case "zip":
            case "tar":
            case "gz":
            case "rar":
                return <Archive className="h-4 w-4 text-orange-500" />;
            default:
                return <File className="h-4 w-4 text-gray-400" />;
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return "0 B";
        const k = 1024;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
    };

    const getFilePath = (fileName: string) => {
        const path = currentPath ? `${currentPath}/${fileName}` : fileName;
        return `/repositories/${repoOwner}/${repoName}/tree/${branch}/${encodeURIComponent(path)}`;
    };

    const getDirPath = (dirName: string) => {
        const path = currentPath ? `${currentPath}/${dirName}` : dirName;
        return `/repositories/${repoOwner}/${repoName}/tree/${branch}/${encodeURIComponent(path)}`;
    };

    const filteredFiles = mockFiles
        .filter((file) => file.name.toLowerCase().includes(searchTerm.toLowerCase()))
        .sort((a, b) => {
            // Always show directories first
            if (a.type !== b.type) {
                return a.type === nodeType.dir ? -1 : 1;
            }

            switch (sortBy) {
                case "name":
                    return a.name.localeCompare(b.name);
                case "modified":
                    return (
                        new Date(b.lastCommit.date).getTime() -
                        new Date(a.lastCommit.date).getTime()
                    );
                case "size":
                    return (b.size || 0) - (a.size || 0);
                default:
                    return 0;
            }
        });

    const breadcrumbs = currentPath.split("/").filter(Boolean);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Header with controls */}
            <div className="border-b border-gray-200 dark:border-gray-700 p-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Breadcrumb Navigation */}
                    <div className="flex items-center space-x-1 text-sm">
                        <Link
                            href={`/repositories/${repoOwner}/${repoName}`}
                            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                        >
                            {repoName}
                        </Link>
                        {breadcrumbs.map((crumb, index) => (
                            <React.Fragment key={index}>
                                <ChevronRight className="h-4 w-4 text-gray-400" />
                                <Link
                                    href={`/repositories/${repoOwner}/${repoName}/tree/${branch}/${breadcrumbs
                                        .slice(0, index + 1)
                                        .join("/")}`}
                                    className="text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    {crumb}
                                </Link>
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Search and Controls */}
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search files..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9 pr-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(e.target.value as "name" | "modified" | "size")
                            }
                            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="name">Sort by Name</option>
                            <option value="modified">Sort by Modified</option>
                            <option value="size">Sort by Size</option>
                        </select>

                        <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                            <Filter className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* File List */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr className="text-left">
                            <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">
                                Last Commit
                            </th>
                            <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">
                                Author
                            </th>
                            <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                                Size
                            </th>
                            <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {/* Parent directory link */}
                        {currentPath && (
                            <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <td className="px-4 py-3">
                                    <Link
                                        href={`/repositories/${repoOwner}/${repoName}/tree/${branch}/${breadcrumbs
                                            .slice(0, -1)
                                            .join("/")}`}
                                        className="flex items-center space-x-3 text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        <Folder className="h-4 w-4" />
                                        <span className="font-medium">..</span>
                                    </Link>
                                </td>
                                <td className="px-4 py-3 hidden sm:table-cell"></td>
                                <td className="px-4 py-3 hidden md:table-cell"></td>
                                <td className="px-4 py-3 hidden lg:table-cell"></td>
                                <td className="px-4 py-3"></td>
                            </tr>
                        )}

                        {filteredFiles.map((file, index) => (
                            <tr
                                key={index}
                                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                            >
                                {/* File Name */}
                                <td className="px-4 py-3">
                                    <Link
                                        href={
                                            file.type === nodeType.dir
                                                ? getDirPath(file.name)
                                                : getFilePath(file.name)
                                        }
                                        className="flex items-center space-x-3 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                    >
                                        {getFileIcon(file)}
                                        <span className="font-medium truncate">{file.name}</span>
                                    </Link>
                                </td>

                                {/* Last Commit */}
                                <td className="px-4 py-3 hidden sm:table-cell">
                                    <div className="text-sm">
                                        <Link
                                            href={`/repositories/${repoOwner}/${repoName}/commit/${file.lastCommit.hash}`}
                                            className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:underline block truncate max-w-xs"
                                            title={file.lastCommit.message}
                                        >
                                            {file.lastCommit.message}
                                        </Link>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            {file.lastModified}
                                        </div>
                                    </div>
                                </td>

                                {/* Author */}
                                <td className="px-4 py-3 hidden md:table-cell">
                                    <Link
                                        href={`/users/${file.lastCommit.author}`}
                                        className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                    >
                                        <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-medium">
                                            {file.lastCommit.author.charAt(0).toUpperCase()}
                                        </div>
                                        <span>{file.lastCommit.author}</span>
                                    </Link>
                                </td>

                                {/* Size */}
                                <td className="px-4 py-3 hidden lg:table-cell">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {file.type === nodeType.file && file.size
                                            ? formatFileSize(file.size)
                                            : "-"}
                                    </span>
                                </td>

                                {/* Actions */}
                                <td className="px-4 py-3">
                                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {file.type === nodeType.file && (
                                            <>
                                                <button
                                                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded"
                                                    title="View file"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded"
                                                    title="Copy file path"
                                                >
                                                    <Copy className="h-4 w-4" />
                                                </button>
                                                <button
                                                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded"
                                                    title="Download file"
                                                >
                                                    <Download className="h-4 w-4" />
                                                </button>
                                            </>
                                        )}
                                        <button
                                            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded"
                                            title="More options"
                                        >
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Empty State */}
            {filteredFiles.length === 0 && (
                <div className="text-center py-12">
                    <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        No files found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        {searchTerm ? `No files match "${searchTerm}"` : "This directory is empty"}
                    </p>
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm("")}
                            className="mt-4 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            Clear search
                        </button>
                    )}
                </div>
            )}

            {/* Footer with file count */}
            {filteredFiles.length > 0 && (
                <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-3">
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span>
                            {filteredFiles.filter((f) => f.type === nodeType.dir).length}{" "}
                            directories, {filteredFiles.filter((f) => f.type === "file").length}{" "}
                            files
                        </span>
                        <span>Last updated {mockFiles[0]?.lastModified}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FileBrowser;

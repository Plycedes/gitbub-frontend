"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Folder,
    FolderOpen,
    FileText,
    File,
    Code,
    Image,
    Settings,
    ChevronRight,
    ChevronDown,
    Download,
    Copy,
    Eye,
    Edit,
    MoreHorizontal,
    Search,
    X,
    GitBranch,
} from "lucide-react";
import { nodeType } from "@/lib/constants";

interface FileNode {
    name: string;
    path: string;
    type: "file" | "dir";
    size?: number;
    extension?: string;
    children?: FileNode[];
    isExpanded?: boolean;
    lastModified?: string;
    content?: string; // For file content
    language?: string; // For syntax highlighting
}

interface TreeViewProps {
    repoOwner: string;
    repoName: string;
    branch: string;
    currentPath: string;
}

// Mock file tree data - replace with actual API call
const mockFileTree: FileNode = {
    name: "",
    path: "",
    type: "dir",
    isExpanded: true,
    children: [
        {
            name: ".github",
            path: ".github",
            type: "dir",
            isExpanded: false,
            children: [
                {
                    name: "workflows",
                    path: ".github/workflows",
                    type: "dir",
                    children: [
                        {
                            name: "ci.yml",
                            path: ".github/workflows/ci.yml",
                            type: "file",
                            extension: "yml",
                            size: 1247,
                            content: `name: CI/CD Pipeline
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm test
      - run: npm run build`,
                            language: "yaml",
                        },
                    ],
                },
            ],
        },
        {
            name: "src",
            path: "src",
            type: "dir",
            isExpanded: true,
            children: [
                {
                    name: "components",
                    path: "src/components",
                    type: "dir",
                    children: [
                        {
                            name: "Button.tsx",
                            path: "src/components/Button.tsx",
                            type: "file",
                            extension: "tsx",
                            size: 2156,
                            content: `import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        {
          'bg-blue-600 text-white hover:bg-blue-700': variant === 'primary',
          'bg-gray-200 text-gray-900 hover:bg-gray-300': variant === 'secondary',
          'border border-gray-300 bg-transparent hover:bg-gray-50': variant === 'outline',
        },
        {
          'h-8 px-3 text-sm': size === 'sm',
          'h-10 px-4': size === 'md',
          'h-12 px-6 text-lg': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};`,
                            language: "tsx",
                        },
                    ],
                },
                {
                    name: "utils",
                    path: "src/utils",
                    type: "dir",
                    children: [
                        {
                            name: "api.ts",
                            path: "src/utils/api.ts",
                            type: "file",
                            extension: "ts",
                            size: 3420,
                            content: `import axios, { AxiosResponse } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

class ApiClient {
  private client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
  });

  constructor() {
    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = \`Bearer \${token}\`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  async get<T>(url: string): Promise<T> {
    const response: AxiosResponse<T> = await this.client.get(url);
    return response.data;
  }

  async post<T>(url: string, data: any): Promise<T> {
    const response: AxiosResponse<T> = await this.client.post(url, data);
    return response.data;
  }
}

export const apiClient = new ApiClient();`,
                            language: "typescript",
                        },
                    ],
                },
            ],
        },
        {
            name: "public",
            path: "public",
            type: "dir",
            children: [
                {
                    name: "favicon.ico",
                    path: "public/favicon.ico",
                    type: "file",
                    extension: "ico",
                    size: 15086,
                },
            ],
        },
        {
            name: "README.md",
            path: "README.md",
            type: "file",
            extension: "md",
            size: 4832,
            content: `# CodeVault

A modern Git repository hosting platform built with Next.js, TypeScript, and modern web technologies.

## Features

- 🚀 **Fast Performance** - Built with Next.js for optimal performance
- 🎨 **Modern UI** - Clean, responsive interface with dark mode support
- 🔒 **Secure** - Advanced security features and authentication
- 📱 **Mobile Friendly** - Works great on all devices
- 🌐 **API First** - RESTful API for all operations

## Quick Start

\`\`\`bash
# Clone the repository
git clone https://github.com/your-username/codevault.git

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, PostgreSQL
- **Authentication**: JWT, OAuth2
- **Deployment**: Vercel, Docker

## Contributing

We welcome contributions! Please read our [Contributing Guidelines](CONTRIBUTING.md) for details.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.`,
            language: "markdown",
        },
        {
            name: "package.json",
            path: "package.json",
            type: "file",
            extension: "json",
            size: 2156,
            content: `{
  "name": "codevault",
  "version": "1.0.0",
  "description": "A modern Git repository hosting platform",
  "main": "index.js",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "jest",
    "test:watch": "jest --watch"
  },
  "dependencies": {
    "next": "^13.4.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "@tailwindcss/typography": "^0.5.9",
    "axios": "^1.4.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "eslint": "^8.40.0",
    "eslint-config-next": "^13.4.0",
    "jest": "^29.5.0",
    "tailwindcss": "^3.3.0"
  },
  "keywords": ["git", "repository", "hosting", "nextjs", "react"],
  "author": "Your Name",
  "license": "MIT"
}`,
            language: "json",
        },
    ],
};

const TreeView: React.FC<TreeViewProps> = () => {
    const router = useRouter();
    const [fileTree, setFileTree] = useState<FileNode>(mockFileTree);
    const [selectedNode, setSelectedNode] = useState<FileNode | null>(null);
    const [sidebarWidth, setSidebarWidth] = useState(320);
    const [isResizing, setIsResizing] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const params = useParams();

    const repoOwner = params.owner as string;
    const repoName = params.repo as string;
    const branch = params.branch as string;
    const currentPath = decodeURIComponent(params.path as string);

    // Find the currently selected node based on the current path
    useEffect(() => {
        const findNodeByPath = (node: FileNode, path: string): FileNode | null => {
            if (node.path === path) return node;
            if (node.children) {
                for (const child of node.children) {
                    const found = findNodeByPath(child, path);
                    if (found) return found;
                }
            }
            return null;
        };
        console.log(currentPath);

        const node = findNodeByPath(fileTree, currentPath);
        setSelectedNode(node);
    }, [currentPath, fileTree]);

    const getFileIcon = (node: FileNode) => {
        if (node.type === nodeType.dir) {
            return node.isExpanded ? (
                <FolderOpen className="h-4 w-4 text-blue-500" />
            ) : (
                <Folder className="h-4 w-4 text-blue-500" />
            );
        }

        const extension = node.extension?.toLowerCase();
        switch (extension) {
            case "js":
            case "jsx":
            case "ts":
            case "tsx":
                return <Code className="h-4 w-4 text-yellow-500" />;
            case "json":
            case "yml":
            case "yaml":
                return <Settings className="h-4 w-4 text-green-500" />;
            case "md":
            case "mdx":
                return <FileText className="h-4 w-4 text-blue-600" />;
            case "png":
            case "jpg":
            case "jpeg":
            case "gif":
            case "svg":
                return <Image className="h-4 w-4 text-purple-500" />;
            default:
                return <File className="h-4 w-4 text-gray-400" />;
        }
    };

    const toggleDirectory = (nodePath: string) => {
        const toggleNode = (node: FileNode): FileNode => {
            if (node.path === nodePath && node.type === nodeType.dir) {
                return { ...node, isExpanded: !node.isExpanded };
            }
            if (node.children) {
                return {
                    ...node,
                    children: node.children.map(toggleNode),
                };
            }
            return node;
        };

        setFileTree(toggleNode(fileTree));
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return "0 B";
        const k = 1024;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
    };

    const renderTreeNode = (node: FileNode, depth: number = 0) => {
        const isSelected = selectedNode?.path === node.path;

        return (
            <div key={node.path}>
                <div
                    className={`flex items-center space-x-2 py-1.5 px-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                        isSelected
                            ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                            : "text-gray-700 dark:text-gray-300"
                    }`}
                    style={{ paddingLeft: `${depth * 16 + 8}px` }}
                    onClick={() => {
                        if (node.type === nodeType.dir) {
                            toggleDirectory(node.path);
                            router.push(
                                `/repositories/${repoOwner}/${repoName}/tree/${branch}/${encodeURIComponent(
                                    node.path
                                )}`
                            );
                        } else {
                            router.push(
                                `/repositories/${repoOwner}/${repoName}/tree/${branch}/${encodeURIComponent(
                                    node.path
                                )}`
                            );
                        }
                    }}
                >
                    {node.type === nodeType.dir && (
                        <button
                            className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleDirectory(node.path);
                            }}
                        >
                            {node.isExpanded ? (
                                <ChevronDown className="h-3 w-3" />
                            ) : (
                                <ChevronRight className="h-3 w-3" />
                            )}
                        </button>
                    )}
                    {getFileIcon(node)}
                    <span className="text-sm truncate flex-1">{node.name}</span>
                </div>

                {node.type === nodeType.dir && node.isExpanded && node.children && (
                    <div>{node.children.map((child) => renderTreeNode(child, depth + 1))}</div>
                )}
            </div>
        );
    };

    const renderFileContent = (node: FileNode) => {
        if (!node.content) {
            return (
                <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
                    <div className="text-center">
                        <File className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>File content not available</p>
                    </div>
                </div>
            );
        }

        return (
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden">
                <pre className="p-4 text-sm overflow-x-auto">
                    <code className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                        {node.content}
                    </code>
                </pre>
            </div>
        );
    };

    const renderDirectoryContent = (node: FileNode) => {
        if (!node.children) return null;

        return (
            <div className="space-y-2">
                {node.children.map((child) => (
                    <div
                        key={child.path}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        onClick={() => {
                            const route =
                                child.type === nodeType.dir
                                    ? `/repositories/${repoOwner}/${repoName}/tree/${branch}/${encodeURIComponent(
                                          child.path
                                      )}`
                                    : `/repositories/${repoOwner}/${repoName}/tree/${branch}/${encodeURIComponent(
                                          child.path
                                      )}`;
                            router.push(route);
                        }}
                    >
                        <div className="flex items-center space-x-3">
                            {getFileIcon(child)}
                            <div>
                                <div className="font-medium text-gray-900 dark:text-white">
                                    {child.name}
                                </div>
                                {child.size && (
                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                        {formatFileSize(child.size)}
                                    </div>
                                )}
                            </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            {/* Sidebar */}
            <div
                className="bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col"
                style={{ width: sidebarWidth }}
            >
                {/* Sidebar Header */}
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                            File Explorer
                        </h3>
                        <div className="flex items-center space-x-1">
                            <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded">
                                <MoreHorizontal className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search files..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm("")}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* File Tree */}
                <div className="flex-1 overflow-y-auto p-2">{renderTreeNode(fileTree)}</div>
            </div>

            {/* Resize Handle */}
            <div
                className="w-1 bg-gray-200 dark:bg-gray-700 cursor-col-resize hover:bg-blue-500 transition-colors"
                onMouseDown={(e) => {
                    setIsResizing(true);
                    const startX = e.clientX;
                    const startWidth = sidebarWidth;

                    const handleMouseMove = (e: MouseEvent) => {
                        const newWidth = startWidth + (e.clientX - startX);
                        if (newWidth >= 200 && newWidth <= 600) {
                            setSidebarWidth(newWidth);
                        }
                    };

                    const handleMouseUp = () => {
                        setIsResizing(false);
                        document.removeEventListener("mousemove", handleMouseMove);
                        document.removeEventListener("mouseup", handleMouseUp);
                    };

                    document.addEventListener("mousemove", handleMouseMove);
                    document.addEventListener("mouseup", handleMouseUp);
                }}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Content Header */}
                {selectedNode && (
                    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                {getFileIcon(selectedNode)}
                                <div>
                                    <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        {selectedNode.name || "Repository Root"}
                                    </h1>
                                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                                        <span className="flex items-center space-x-1">
                                            <GitBranch className="h-4 w-4" />
                                            <span>{branch}</span>
                                        </span>
                                        {selectedNode.size && (
                                            <span>{formatFileSize(selectedNode.size)}</span>
                                        )}
                                        {selectedNode.language && (
                                            <span>{selectedNode.language}</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-2">
                                {selectedNode.type === "file" && (
                                    <>
                                        <button className="flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <Eye className="h-4 w-4" />
                                            <span>Raw</span>
                                        </button>
                                        <button className="flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <Copy className="h-4 w-4" />
                                            <span>Copy</span>
                                        </button>
                                        <button className="flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <Download className="h-4 w-4" />
                                            <span>Download</span>
                                        </button>
                                    </>
                                )}
                                <button className="flex items-center space-x-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                                    <Edit className="h-4 w-4" />
                                    <span>Edit</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6">
                    {selectedNode ? (
                        <div className="max-w-none">
                            {selectedNode.type === "file" ? (
                                renderFileContent(selectedNode)
                            ) : (
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                        Contents of {selectedNode.name || "root directory"}
                                    </h2>
                                    {renderDirectoryContent(selectedNode)}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
                            <div className="text-center">
                                <Folder className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                <h3 className="text-xl font-medium mb-2">
                                    Select a file or folder
                                </h3>
                                <p>Choose an item from the sidebar to view its contents</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TreeView;

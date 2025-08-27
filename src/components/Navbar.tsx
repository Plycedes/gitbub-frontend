"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Menu, X } from "lucide-react";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="relative z-50 px-6 py-4 backdrop-blur-sm bg-gray-900/50 border-b border-gray-800">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center space-x-8">
                    <Link
                        href="/"
                        className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
                    >
                        Gitbub
                    </Link>
                    <div className="hidden md:flex items-center space-x-6">
                        <Link
                            href="/profile"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Profile
                        </Link>
                        <Link
                            href="/respositories"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Repositories
                        </Link>
                        <Link
                            href="/open-source"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Open Source
                        </Link>
                        <Link
                            href="/products"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Products
                        </Link>
                    </div>
                </div>

                <div className="hidden md:flex items-center space-x-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search repositories..."
                            className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-purple-500 transition-colors w-64"
                        />
                    </div>
                    <Link
                        href="/signin"
                        className="text-gray-300 hover:text-white transition-colors px-4 py-2"
                    >
                        Sign in
                    </Link>
                    <Link
                        href="/signup"
                        className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
                    >
                        Sign up
                    </Link>
                </div>

                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-b border-gray-800 p-6">
                    <div className="flex flex-col space-y-4">
                        <Link
                            href="/product"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Product
                        </Link>
                        <Link
                            href="/solutions"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Solutions
                        </Link>
                        <Link
                            href="/open-source"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Open Source
                        </Link>
                        <Link
                            href="/pricing"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/signin"
                            className="text-gray-300 hover:text-white transition-colors"
                        >
                            Sign in
                        </Link>
                        <Link
                            href="/signup"
                            className="bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-2 rounded-lg font-medium w-fit"
                        >
                            Sign up
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

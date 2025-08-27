import React from "react";

const Footer = () => {
    return (
        <footer className="relative z-10 border-t border-gray-800 px-6 py-12 mt-20">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            Gitbub
                        </div>
                        <p className="text-gray-400 text-sm">
                            The future of collaborative development is here.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Product</h4>
                        <div className="space-y-2 text-sm text-gray-400">
                            <a href="#" className="block hover:text-white transition-colors">
                                Features
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Security
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Enterprise
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Pricing
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Platform</h4>
                        <div className="space-y-2 text-sm text-gray-400">
                            <a href="#" className="block hover:text-white transition-colors">
                                API
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Documentation
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Status
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Marketplace
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Support</h4>
                        <div className="space-y-2 text-sm text-gray-400">
                            <a href="#" className="block hover:text-white transition-colors">
                                Help
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Community
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Contact
                            </a>
                            <a href="#" className="block hover:text-white transition-colors">
                                Resources
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                    © 2025 CodeVault. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

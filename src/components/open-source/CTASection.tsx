import { Heart } from "lucide-react";

const CTASection = () => {
    return (
        <section className="bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 py-20">
            <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Heart className="w-16 h-16 text-pink-400 mx-auto mb-6" />
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Ready to Make an Impact?
                </h2>

                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    Join millions of developers who are building the future through open source
                    collaboration. Your contributions matter, no matter how small.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-4 bg-white text-purple-900 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                        Start Your First PR
                    </button>
                    <button className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-purple-900 rounded-lg font-semibold transition-all duration-300">
                        Browse Issues
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;

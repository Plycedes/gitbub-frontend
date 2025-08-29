"use client";

import React, { useState } from "react";
import { Github, Mail, Lock, Code, Loader } from "lucide-react";
import InputField from "@/components/InputField";
import { useRouter } from "next/navigation";

interface SignInFormData {
    email: string;
    password: string;
    rememberMe: boolean;
}

interface FormErrors {
    [key: string]: string;
}

interface ValidationResult {
    isValid: boolean;
    errors: FormErrors;
}

const SignInPage = () => {
    const [formData, setFormData] = useState<SignInFormData>({
        email: "",
        password: "",
        rememberMe: false,
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateSignInForm = (data: SignInFormData): ValidationResult => {
        const errors: FormErrors = {};

        if (!data.email) {
            errors.email = "Email is required";
        } else if (!validateEmail(data.email)) {
            errors.email = "Please enter a valid email address";
        }

        if (!data.password) {
            errors.password = "Password is required";
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    const handleSubmit = async () => {
        const validation = validateSignInForm(formData);
        setErrors(validation.errors);

        if (!validation.isValid) return;

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            console.log("Sign in attempt:", formData);
            // Handle successful sign in
        }, 2000);
    };

    const updateFormData = <K extends keyof SignInFormData>(field: K, value: SignInFormData[K]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
            </div>
            <div className="relative flex items-center gap-20">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                            <Code className="w-10 h-10 text-white" />
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-2">Hello there</h1>
                    <p className="text-gray-400">Sign in to your Gitbub account</p>
                    <div className="mt-6 text-center">
                        <span className="text-gray-400">Don't have an account? </span>
                        <button
                            onClick={() => router.replace("/signup")}
                            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                        >
                            Sign up
                        </button>
                    </div>
                </div>

                <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-500"></div>
                    <div className="space-y-6">
                        <InputField
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(value) => updateFormData("email", value)}
                            error={errors.email}
                            placeholder="Enter your email"
                            icon={<Mail size={20} />}
                            required
                        />

                        <InputField
                            label="Password"
                            type="password"
                            value={formData.password}
                            onChange={(value) => updateFormData("password", value)}
                            error={errors.password}
                            placeholder="Enter your password"
                            icon={<Lock size={20} />}
                            showPasswordToggle
                            required
                        />

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.rememberMe}
                                    onChange={(e) => updateFormData("rememberMe", e.target.checked)}
                                    className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
                                />
                                <span className="text-sm text-gray-300">Remember me</span>
                            </label>
                            <button
                                type="button"
                                className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            onClick={handleSubmit}
                            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader className="animate-spin" size={20} />
                                    Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignInPage;

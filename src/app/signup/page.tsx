"use client";

import InputField from "@/components/InputField";
import { Code, User, Mail, AlertCircle, Loader, Github, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SignUpFormData {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
}

interface FormErrors {
    [key: string]: string;
}

interface ValidationResult {
    isValid: boolean;
    errors: FormErrors;
}

const SignUpPage = () => {
    const [formData, setFormData] = useState<SignUpFormData>({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        acceptTerms: false,
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
        const errors: string[] = [];

        if (password.length < 8) {
            errors.push("At least 8 characters");
        }
        if (!/(?=.*[a-z])/.test(password)) {
            errors.push("One lowercase letter");
        }
        if (!/(?=.*[A-Z])/.test(password)) {
            errors.push("One uppercase letter");
        }
        if (!/(?=.*\d)/.test(password)) {
            errors.push("One number");
        }
        if (!/(?=.*[@$!%*?&])/.test(password)) {
            errors.push("One special character");
        }

        return {
            isValid: errors.length === 0,
            errors,
        };
    };

    const validateUsername = (username: string): boolean => {
        return username.length >= 3 && /^[a-zA-Z0-9_-]+$/.test(username);
    };

    const PasswordStrength: React.FC<{ password: string }> = ({ password }) => {
        const { isValid, errors } = validatePassword(password);

        if (!password) return null;

        const getStrengthColor = (): string => {
            if (errors.length <= 1) return "bg-green-500";
            if (errors.length <= 3) return "bg-yellow-500";
            return "bg-red-500";
        };

        const getStrengthText = (): string => {
            if (errors.length <= 1) return "Strong";
            if (errors.length <= 3) return "Medium";
            return "Weak";
        };

        return (
            <div className="mt-2 space-y-2">
                <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-300 ${getStrengthColor()}`}
                            style={{ width: `${Math.max(20, (5 - errors.length) * 25)}%` }}
                        />
                    </div>
                    <span
                        className={`text-sm font-medium ${
                            errors.length <= 1
                                ? "text-green-400"
                                : errors.length <= 3
                                ? "text-yellow-400"
                                : "text-red-400"
                        }`}
                    >
                        {getStrengthText()}
                    </span>
                </div>

                {errors.length > 0 && (
                    <div className="space-y-1">
                        {errors.map((error, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2 text-xs text-gray-400"
                            >
                                <div className="w-1 h-1 rounded-full bg-gray-500" />
                                <span>{error}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const validateSignUpForm = (data: SignUpFormData): ValidationResult => {
        const errors: FormErrors = {};

        if (!data.username) {
            errors.username = "Username is required";
        } else if (!validateUsername(data.username)) {
            errors.username =
                "Username must be at least 3 characters and contain only letters, numbers, hyphens, and underscores";
        }

        if (!data.email) {
            errors.email = "Email is required";
        } else if (!validateEmail(data.email)) {
            errors.email = "Please enter a valid email address";
        }

        if (!data.password) {
            errors.password = "Password is required";
        } else {
            const passwordValidation = validatePassword(data.password);
            if (!passwordValidation.isValid) {
                errors.password = "Password does not meet requirements";
            }
        }

        if (!data.confirmPassword) {
            errors.confirmPassword = "Please confirm your password";
        } else if (data.password !== data.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
        }

        if (!data.acceptTerms) {
            errors.acceptTerms = "You must accept the terms and conditions";
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    };

    const handleSubmit = async () => {
        const validation = validateSignUpForm(formData);
        setErrors(validation.errors);

        if (!validation.isValid) return;

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            console.log("Sign up attempt:", formData);
            // Handle successful sign up
        }, 2000);
    };

    const updateFormData = <K extends keyof SignUpFormData>(field: K, value: SignUpFormData[K]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 gap-20">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
            </div>
            <div className="relative flex gap-20 items-center">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                            <Code className="w-10 h-10 text-white" />
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-2">Join Gitbub</h1>
                    <p className="text-gray-400">Start your open source journey today</p>
                    <div className="mt-6 text-center">
                        <span className="text-gray-400">Already have an account? </span>
                        <button
                            onClick={() => router.replace("/signin")}
                            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                        >
                            Sign in
                        </button>
                    </div>
                </div>

                <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-500"></div>
                    <div className="space-y-6">
                        <InputField
                            label="Username"
                            type="text"
                            value={formData.username}
                            onChange={(value) => updateFormData("username", value)}
                            error={errors.username}
                            placeholder="Choose a username"
                            icon={<User size={20} />}
                            required
                        />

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

                        <div>
                            <InputField
                                label="Password"
                                type="password"
                                value={formData.password}
                                onChange={(value) => updateFormData("password", value)}
                                error={errors.password}
                                placeholder="Create a password"
                                icon={<Lock size={20} />}
                                showPasswordToggle
                                required
                            />
                            <PasswordStrength password={formData.password} />
                        </div>

                        <div>
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.acceptTerms}
                                    onChange={(e) =>
                                        updateFormData("acceptTerms", e.target.checked)
                                    }
                                    className="w-4 h-4 mt-1 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
                                />
                                <span className="text-sm text-gray-300">
                                    I agree to the{" "}
                                    <button
                                        type="button"
                                        className="text-purple-400 hover:text-purple-300 underline"
                                    >
                                        Terms of Service
                                    </button>{" "}
                                    and{" "}
                                    <button
                                        type="button"
                                        className="text-purple-400 hover:text-purple-300 underline"
                                    >
                                        Privacy Policy
                                    </button>
                                </span>
                            </label>
                            {errors.acceptTerms && (
                                <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                                    <AlertCircle size={16} />
                                    <span>{errors.acceptTerms}</span>
                                </div>
                            )}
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
                                    Creating account...
                                </>
                            ) : (
                                "Create Account"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;

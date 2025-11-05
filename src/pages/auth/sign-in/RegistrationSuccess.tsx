// Frontend/src/pages/auth/RegistrationSuccess.tsx - Professional Registration Success Page

import { useSearchParams } from "react-router-dom";
// import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Mail, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function RegistrationSuccess() {
    // const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const email = searchParams.get("email");

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-emerald-900/20 dark:to-purple-900/20 relative overflow-hidden">
            {/* Theme Toggle */}
            <div className="fixed top-4 right-4 z-50">
                <ThemeToggle />
            </div>

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Floating orbs */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob dark:bg-emerald-500/20"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000 dark:bg-blue-500/20"></div>
                <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000 dark:bg-purple-500/20"></div>

                {/* Sparkle effects */}
                <div className="absolute top-1/4 left-1/4 animate-pulse">
                    <Sparkles className="w-6 h-6 text-yellow-400/60" />
                </div>
                <div className="absolute top-3/4 right-1/4 animate-pulse animation-delay-2000">
                    <Sparkles className="w-4 h-4 text-pink-400/60" />
                </div>
                <div className="absolute top-1/2 right-1/3 animate-pulse animation-delay-4000">
                    <Sparkles className="w-5 h-5 text-blue-400/60" />
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-12">
                <Card className="w-full max-w-md shadow-2xl border-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl overflow-hidden">
                    <CardContent className="p-8">
                        {/* Success Icon with Animation */}
                        <div className="flex justify-center mb-6">
                            <div className="relative">
                                {/* Pulsing rings */}
                                <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"></div>
                                <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-pulse"></div>

                                {/* Main icon */}
                                <div className="relative bg-gradient-to-br from-emerald-500 to-green-600 rounded-full p-5 shadow-xl">
                                    <CheckCircle2 className="w-12 h-12 text-white animate-scale-in" />
                                </div>
                            </div>
                        </div>

                        {/* Success Message */}
                        <div className="text-center space-y-5">
                            {/* Main Heading */}
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-in">
                                Registration Successful!
                            </h1>

                            {/* Subheading */}
                            <p className="text-lg text-gray-700 dark:text-gray-200 font-medium animate-fade-in animation-delay-200">
                                Thank you for registering with us.
                            </p>

                            {/* Description */}
                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-5 space-y-3 animate-fade-in animation-delay-400">
                                <div className="flex items-start justify-center gap-2 text-gray-700 dark:text-gray-200">
                                    <Mail className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-sm text-left">
                                        you will be able to login soon.
                                    </p>
                                </div>

                                {email && (
                                    <p className="text-base font-semibold text-blue-600 dark:text-blue-400 break-all px-2">
                                        {email}
                                    </p>
                                )}

                                <div className="pt-2 space-y-2 text-gray-600 dark:text-gray-300 text-sm">
                                    <p className="leading-relaxed">
                                        Your details have been securely submitted and recorded. We’re processing your information to complete the setup.
                                    </p>
                                    <p className="font-medium text-emerald-600 dark:text-emerald-400">
                                        You’ll be notified once everything is ready. Thank you for your patience and trust in our system.
                                    </p>
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3 animate-fade-in animation-delay-600">
                                <p className="text-xs text-amber-800 dark:text-amber-200">
                                    <strong>Note:</strong> Please ensure your provided information is accurate to avoid delays in processing.
                                </p>
                            </div>

                            {/* Action Button */}
                            {/* <div className="pt-6 animate-fade-in animation-delay-800">
                                <Button
                                    onClick={() => navigate("/")}
                                    size="lg"
                                    className="w-full h-12 text-base font-semibold bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 group"
                                >
                                    Go to Login Page
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div> */}
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 opacity-10 rounded-full filter blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-400 to-emerald-400 opacity-10 rounded-full filter blur-3xl"></div>
                    </CardContent>
                </Card>
            </div>

            {/* CSS for animations */}
            <style>{`
                @keyframes scale-in {
                    from {
                        transform: scale(0);
                    }
                    to {
                        transform: scale(1);
                    }
                }

                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-scale-in {
                    animation: scale-in 0.5s ease-out;
                }

                .animate-fade-in {
                    animation: fade-in 0.6s ease-out forwards;
                    opacity: 0;
                }

                .animation-delay-200 {
                    animation-delay: 0.2s;
                }

                .animation-delay-400 {
                    animation-delay: 0.4s;
                }

                .animation-delay-600 {
                    animation-delay: 0.6s;
                }

                .animation-delay-800 {
                    animation-delay: 0.8s;
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }

                .animation-delay-4000 {
                    animation-delay: 4s;
                }

                @keyframes blob {
                    0% {
                        transform: translate(0px, 0px) scale(1);
                    }
                    33% {
                        transform: translate(30px, -50px) scale(1.1);
                    }
                    66% {
                        transform: translate(-20px, 20px) scale(0.9);
                    }
                    100% {
                        transform: translate(0px, 0px) scale(1);
                    }
                }

                .animate-blob {
                    animation: blob 7s infinite;
                }
            `}</style>
        </div>
    );
}
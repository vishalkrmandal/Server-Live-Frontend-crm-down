import { AlertCircle, Wallet, Home } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';

export default function ComplianceNotice() {
    const navigate = useNavigate();

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-3 sm:p-4">
            {/* Compliance Notice Display */}
            <div className="w-full max-w-xl">
                <div className="relative overflow-hidden rounded-xl border-2 border-amber-500 dark:border-amber-600 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 dark:from-gray-900 dark:via-amber-900/20 dark:to-orange-900/20 shadow-xl">
                    {/* Animated Background */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-300/20 rounded-full mix-blend-multiply filter blur-2xl animate-blob dark:bg-amber-600/10"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-300/20 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000 dark:bg-orange-600/10"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-yellow-300/20 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000 dark:bg-yellow-600/10"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 p-4 sm:p-6 md:p-8 text-center space-y-3 sm:space-y-4">
                        {/* Icon */}
                        <div className="mx-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-md animate-pulse">
                            <AlertCircle className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                        </div>

                        {/* Title */}
                        <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent px-2">
                            Important Notice
                        </h1>

                        {/* Main Message */}
                        <div className="space-y-2.5 sm:space-y-3 max-w-xl mx-auto">
                            <div className="rounded-lg bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-2.5 sm:p-3 border border-amber-200 dark:border-amber-800 shadow-md">
                                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                    Dear user,<br />
                                    We are working on compliance with the government.
                                </p>
                            </div>

                            {/* Highlight Box */}
                            <div className="rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 p-0.5 shadow-lg">
                                <div className="rounded-md bg-amber-50 dark:bg-gray-900 p-2.5 sm:p-3">
                                    <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 mb-1.5">
                                        <Wallet className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-600 dark:text-amber-500 flex-shrink-0" />
                                        <h2 className="text-sm sm:text-base font-bold text-amber-900 dark:text-amber-200 text-center sm:text-left">
                                            Service Status
                                        </h2>
                                    </div>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 leading-relaxed">
                                        Deposit and withdrawal will be restricted till{" "}
                                        <span className="inline-block px-1.5 sm:px-2 py-0.5 bg-amber-200 dark:bg-amber-800 rounded text-amber-900 dark:text-amber-100 font-bold text-xs mt-1 sm:mt-0">
                                            15/03/2026
                                        </span>
                                    </p>
                                </div>
                            </div>

                            {/* Reassurance Message */}
                            <div className="rounded-lg bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-2.5 sm:p-3 border border-amber-200 dark:border-amber-800 shadow-md">
                                <div className="flex items-start gap-2">
                                    <div className="flex-shrink-0 mt-0.5">
                                        <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center">
                                            <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 text-left leading-relaxed">
                                        Rest assured your funds are safe in your meta account and all our IB's are active. We will continue all withdrawals as per norms.
                                    </p>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="pt-1.5 sm:pt-2 px-2">
                                <p className="text-xs text-gray-600 dark:text-gray-400 italic">
                                    Inconvenience caused is registered
                                </p>
                                <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-400 mt-1">
                                    Thanks for your trust! 🙏
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row gap-2 justify-center px-2">
                            <Button
                                onClick={() => navigate('/client/dashboard')}
                                className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold px-4 sm:px-5 py-1.5 sm:py-2 rounded-md shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-xs"
                            >
                                <Home className="w-3 h-3 mr-1" />
                                Go to Dashboard
                            </Button>
                            <Button
                                onClick={() => navigate(-1)}
                                variant="outline"
                                className="w-full sm:w-auto border-2 border-amber-500 dark:border-amber-600 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 font-semibold px-4 sm:px-5 py-1.5 sm:py-2 rounded-md shadow-md hover:shadow-lg transition-all duration-300 text-xs"
                            >
                                Go Back
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
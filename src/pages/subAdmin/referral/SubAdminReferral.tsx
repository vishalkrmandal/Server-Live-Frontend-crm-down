// Frontend\src\pages\subAdmin\referral\SubAdminReferral.tsx

import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Copy, Share2, Users, Crown, XCircle, Clock, AlertCircle, TrendingUp } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface SubAdminConfiguration {
    _id: string;
    referralCode: string | null;
    status: string;
    rejectionReason?: string;
}

const SubAdminReferral = () => {
    const [config, setConfig] = useState<SubAdminConfiguration | null>(null);
    const [referralLink, setReferralLink] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [affiliateId, setAffiliateId] = useState<string>('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchConfig();
    }, []);

    const fetchConfig = async () => {
        try {
            const token = localStorage.getItem('subadminToken');

            if (!token) {
                navigate('/login/subadmin');
                return;
            }

            const response = await axios.get(`${API_BASE_URL}/api/subadmin/config`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success && response.data.data) {
                setConfig(response.data.data);

                if (response.data.data.referralCode && response.data.data.status === 'active') {
                    const clientUrl = import.meta.env.VITE_CLIENT_URL || 'http://localhost:5173';
                    setReferralLink(`${clientUrl}/signup/${response.data.data.referralCode}`);
                    setAffiliateId(response.data.data.referralCode.toUpperCase());
                }
            }
        } catch (error: any) {
            console.error("Error fetching config:", error);
            if (error.response?.status === 404) {
                setConfig(null);
            }
        }
    };

    const handleCreateRequest = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('subadminToken');

            if (!token) {
                navigate('/login/subadmin');
                return;
            }

            const response = await axios.post(
                `${API_BASE_URL}/api/subadmin/request`,
                {},
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                setConfig(response.data.data);
                toast.success(response.data.message);
            }
        } catch (error: any) {
            console.error("Error creating request:", error);
            if (error.response?.data?.message) {
                toast.error(error.response.data.message);
            } else {
                toast.error("Failed to submit request. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCopyToClipboard = (text: string, type: string) => {
        navigator.clipboard.writeText(text);
        toast.success(`${type} copied to clipboard!`);
    };

    const handleShareLink = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Join our platform!',
                    text: 'Sign up using my referral link',
                    url: referralLink,
                });
                toast.success("Shared successfully!");
            } catch (error) {
                console.error('Error sharing:', error);
                handleCopyToClipboard(referralLink, 'Link');
            }
        } else {
            handleCopyToClipboard(referralLink, 'Link');
        }
    };

    const shouldShowRequestButton = () => {
        return !config || config.status === 'rejected' || config.status === 'inactive';
    };

    return (
        <div className="container mx-auto py-6 max-w-4xl">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-2">
                        <Users className="h-6 w-6" />
                        Sub-Admin Referral Program
                    </CardTitle>
                    <CardDescription className="text-center">
                        {config && config.referralCode
                            ? 'Share your referral link to grow your managed client base'
                            : 'Generate your referral link to start managing clients'
                        }
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {shouldShowRequestButton() ? (
                        <div className="flex flex-col items-center space-y-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                                <TrendingUp className="h-8 w-8 text-white" />
                            </div>

                            {config && config.status === 'rejected' && (
                                <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 w-full">
                                    <XCircle className="h-4 w-4 text-red-600" />
                                    <AlertTitle className="text-red-800 dark:text-red-200">
                                        Previous Request Rejected
                                    </AlertTitle>
                                    <AlertDescription className="text-red-700 dark:text-red-300">
                                        {config.rejectionReason || 'Your previous request was rejected.'}
                                        <br />
                                        You can submit a new request below.
                                    </AlertDescription>
                                </Alert>
                            )}

                            <p className="text-center text-muted-foreground">
                                Request activation to receive your unique referral link and start managing clients.
                            </p>

                            <Button
                                onClick={handleCreateRequest}
                                disabled={loading}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                            >
                                {loading ? 'Submitting...' :
                                    config && config.status === 'rejected' ? 'Resubmit Request' :
                                        'Request Activation'}
                            </Button>
                        </div>
                    ) : config && config.status === 'pending_approval' ? (
                        <div className="space-y-6">
                            <Alert className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
                                <Clock className="h-4 w-4 text-yellow-600" />
                                <AlertTitle className="text-yellow-800 dark:text-yellow-200">
                                    Request Pending Approval
                                </AlertTitle>
                                <AlertDescription className="text-yellow-700 dark:text-yellow-300">
                                    Your activation request is pending admin approval. You'll receive your referral code once approved.
                                </AlertDescription>
                            </Alert>

                            <div className="text-center py-8">
                                <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Clock className="h-10 w-10 text-yellow-600" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">Awaiting Approval</h3>
                                <p className="text-muted-foreground">
                                    Your request is being reviewed. This typically takes 1-2 business days.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Affiliate ID */}
                            <div className="space-y-2">
                                <Label htmlFor="affiliate-id" className="flex items-center gap-2">
                                    <Crown className="h-4 w-4" />
                                    Referral Code:
                                </Label>
                                <div className="flex items-center space-x-2">
                                    <Input
                                        id="affiliate-id"
                                        value={affiliateId}
                                        readOnly
                                        className="font-bold text-lg bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20"
                                    />
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => config && config.referralCode && handleCopyToClipboard(config.referralCode, 'Referral code')}
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Referral Link */}
                            <div className="space-y-2">
                                <Label htmlFor="referral-link" className="flex items-center gap-2">
                                    <Share2 className="h-4 w-4" />
                                    Your Referral Link:
                                </Label>
                                <div className="flex items-center space-x-2">
                                    <Input
                                        id="referral-link"
                                        value={referralLink}
                                        readOnly
                                        className="font-medium"
                                    />
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handleCopyToClipboard(referralLink, 'Referral link')}
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={handleShareLink}
                                    >
                                        <Share2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Status Badge */}
                            <div className="grid grid-cols-1 gap-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg">
                                <div className="text-center justify-center">
                                    <Badge
                                        variant="default"
                                        className="text-lg px-4 py-2 bg-green-600"
                                    >
                                        ACTIVE
                                    </Badge>
                                    <div className="text-sm text-muted-foreground mt-1">Referral Status</div>
                                </div>
                            </div>

                            <Alert>
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>How it works</AlertTitle>
                                <AlertDescription>
                                    <ul className="list-disc list-inside space-y-1 mt-2">
                                        <li>Share your referral link with potential clients</li>
                                        <li>When they sign up, they become your managed clients</li>
                                        <li>If they create IB accounts and refer others, those clients also become managed by you</li>
                                        <li>You have full access to manage all clients in your network</li>
                                    </ul>
                                </AlertDescription>
                            </Alert>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default SubAdminReferral;
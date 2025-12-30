import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CheckCircle, XCircle, Clock, Mail, Calendar, User } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface SubAdminRequest {
    _id: string;
    userId: {
        _id: string;
        firstname: string;
        lastname: string;
        email: string;
    };
    status: string;
    createdAt: string;
}

export default function SubAdminRequests() {
    const [requests, setRequests] = useState<SubAdminRequest[]>([]);
    const [loading, setLoading] = useState(false);
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<SubAdminRequest | null>(null);
    const [rejectionReason, setRejectionReason] = useState('');

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('adminToken');

            const response = await axios.get(
                `${API_BASE_URL}/api/admin/subadmin/requests?status=pending_approval`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                setRequests(response.data.data);
            }
        } catch (error: any) {
            console.error('Error fetching requests:', error);
            toast.error(error.response?.data?.message || 'Failed to fetch requests');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (requestId: string) => {
        try {
            const token = localStorage.getItem('adminToken');

            const response = await axios.patch(
                `${API_BASE_URL}/api/admin/subadmin/requests/${requestId}/approve`,
                {},
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                toast.success('Sub-admin request approved successfully');
                fetchRequests();
            }
        } catch (error: any) {
            console.error('Error approving request:', error);
            toast.error(error.response?.data?.message || 'Failed to approve request');
        }
    };

    const handleReject = async () => {
        if (!selectedRequest) return;

        try {
            const token = localStorage.getItem('adminToken');

            const response = await axios.patch(
                `${API_BASE_URL}/api/admin/subadmin/requests/${selectedRequest._id}/reject`,
                { reason: rejectionReason },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                toast.success('Sub-admin request rejected');
                setRejectDialogOpen(false);
                setRejectionReason('');
                setSelectedRequest(null);
                fetchRequests();
            }
        } catch (error: any) {
            console.error('Error rejecting request:', error);
            toast.error(error.response?.data?.message || 'Failed to reject request');
        }
    };

    return (
        <div className="container mx-auto py-4 px-4 md:py-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl md:text-2xl font-bold flex items-center gap-2">
                        <Clock className="h-5 w-5 md:h-6 md:w-6" />
                        Sub-Admin Requests
                    </CardTitle>
                    <CardDescription className="text-sm md:text-base">
                        Review and approve pending sub-admin requests
                    </CardDescription>
                </CardHeader>

                <CardContent className="px-2 sm:px-6">
                    {loading ? (
                        <div className="text-center py-8">
                            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
                            <p className="mt-2 text-muted-foreground text-sm">Loading...</p>
                        </div>
                    ) : requests.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground text-sm md:text-base">
                            No pending requests
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table View - Hidden on mobile */}
                            <div className="hidden lg:block overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Requested Date</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {requests.map((request) => (
                                            <TableRow key={request._id}>
                                                <TableCell className="font-medium">
                                                    {request.userId.firstname} {request.userId.lastname}
                                                </TableCell>
                                                <TableCell>{request.userId.email}</TableCell>
                                                <TableCell>
                                                    {new Date(request.createdAt).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">
                                                        {request.status.replace('_', ' ')}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <Button
                                                            size="sm"
                                                            className="bg-green-600 hover:bg-green-700"
                                                            onClick={() => handleApprove(request._id)}
                                                        >
                                                            <CheckCircle className="h-4 w-4 mr-1" />
                                                            Approve
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="destructive"
                                                            onClick={() => {
                                                                setSelectedRequest(request);
                                                                setRejectDialogOpen(true);
                                                            }}
                                                        >
                                                            <XCircle className="h-4 w-4 mr-1" />
                                                            Reject
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Mobile Card View - Visible on mobile only */}
                            <div className="lg:hidden space-y-4">
                                {requests.map((request) => (
                                    <Card key={request._id} className="overflow-hidden">
                                        <CardHeader className="pb-3">
                                            <div className="flex justify-between items-start gap-2">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <User className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                                        <CardTitle className="text-base font-semibold truncate">
                                                            {request.userId.firstname} {request.userId.lastname}
                                                        </CardTitle>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Mail className="h-3 w-3 flex-shrink-0" />
                                                        <span className="truncate">{request.userId.email}</span>
                                                    </div>
                                                </div>
                                                <Badge variant="secondary" className="flex-shrink-0">
                                                    {request.status.replace('_', ' ')}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0 space-y-3">
                                            {/* Requested Date */}
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Calendar className="h-3 w-3" />
                                                <span>Requested: {new Date(request.createdAt).toLocaleDateString()}</span>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-2 pt-2">
                                                <Button
                                                    size="sm"
                                                    className="bg-green-600 hover:bg-green-700 flex-1"
                                                    onClick={() => handleApprove(request._id)}
                                                >
                                                    <CheckCircle className="h-4 w-4 mr-1" />
                                                    Approve
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    className="flex-1"
                                                    onClick={() => {
                                                        setSelectedRequest(request);
                                                        setRejectDialogOpen(true);
                                                    }}
                                                >
                                                    <XCircle className="h-4 w-4 mr-1" />
                                                    Reject
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* Reject Dialog */}
            <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
                <DialogContent className="max-w-[90vw] sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="text-base sm:text-lg">Reject Sub-Admin Request</DialogTitle>
                        <DialogDescription className="text-sm">
                            Provide a reason for rejecting this request
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <Label htmlFor="rejection-reason" className="text-sm">Rejection Reason</Label>
                        <Textarea
                            id="rejection-reason"
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="Enter rejection reason..."
                            rows={4}
                            className="text-sm"
                        />
                    </div>
                    <DialogFooter className="flex-col sm:flex-row gap-2">
                        <Button
                            variant="outline"
                            className="w-full sm:w-auto"
                            onClick={() => {
                                setRejectDialogOpen(false);
                                setRejectionReason('');
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            className="w-full sm:w-auto"
                            onClick={handleReject}
                            disabled={!rejectionReason.trim()}
                        >
                            Reject Request
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
    UserPlus,
    Shield,
    Users,
    CheckCircle,
    XCircle,
    Trash2,
    Crown,
    Mail,
    Calendar,
} from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface SubAdmin {
    _id: string;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    status: string;
    createdAt: string;
    config?: {
        referralCode: string;
        status: string;
    };
    managedClientsCount: number;
}

export default function SubAdminManagement() {
    const navigate = useNavigate();
    const [subAdmins, setSubAdmins] = useState<SubAdmin[]>([]);
    const [loading, setLoading] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedSubAdmin, setSelectedSubAdmin] = useState<SubAdmin | null>(null);

    useEffect(() => {
        fetchSubAdmins();
    }, []);

    const fetchSubAdmins = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('adminToken');

            const response = await axios.get(`${API_BASE_URL}/api/admin/subadmin`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                setSubAdmins(response.data.data);
            }
        } catch (error: any) {
            console.error('Error fetching sub-admins:', error);
            toast.error(error.response?.data?.message || 'Failed to fetch sub-admins');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusToggle = async (subAdminId: string, currentStatus: string) => {
        try {
            const newStatus = currentStatus === 'activated' ? 'suspended' : 'activated';
            const token = localStorage.getItem('adminToken');

            const response = await axios.patch(
                `${API_BASE_URL}/api/admin/subadmin/${subAdminId}/status`,
                { status: newStatus },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                toast.success(`Sub-admin ${newStatus} successfully`);
                fetchSubAdmins();
            }
        } catch (error: any) {
            console.error('Error updating status:', error);
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
    };

    const handleDeleteSubAdmin = async () => {
        if (!selectedSubAdmin) return;

        try {
            const token = localStorage.getItem('adminToken');

            const response = await axios.delete(
                `${API_BASE_URL}/api/admin/subadmin/${selectedSubAdmin._id}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                toast.success('Sub-admin deleted successfully');
                setDeleteDialogOpen(false);
                setSelectedSubAdmin(null);
                fetchSubAdmins();
            }
        } catch (error: any) {
            console.error('Error deleting sub-admin:', error);
            toast.error(error.response?.data?.message || 'Failed to delete sub-admin');
        }
    };

    return (
        <div className="container mx-auto py-4 px-4 md:py-6">
            <Card>
                <CardHeader className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                        <div>
                            <CardTitle className="text-xl md:text-2xl font-bold flex items-center gap-2">
                                <Shield className="h-5 w-5 md:h-6 md:w-6" />
                                Sub-Admin Management
                            </CardTitle>
                            <CardDescription className="text-sm md:text-base mt-1.5">
                                Create and manage sub-administrators with limited access
                            </CardDescription>
                        </div>
                        <Button
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 w-full sm:w-auto"
                            onClick={() => navigate('/admin/subadmin/create')}
                        >
                            <UserPlus className="h-4 w-4 mr-2" />
                            Create Sub-Admin
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="px-2 sm:px-6">
                    {loading && subAdmins.length === 0 ? (
                        <div className="text-center py-8">
                            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
                            <p className="mt-2 text-muted-foreground text-sm">Loading...</p>
                        </div>
                    ) : subAdmins.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground text-sm md:text-base">
                            No sub-admins found. Create one to get started.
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
                                            <TableHead>Referral Code</TableHead>
                                            <TableHead>Managed Clients</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Created</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {subAdmins.map((subAdmin) => (
                                            <TableRow key={subAdmin._id}>
                                                <TableCell className="font-medium">
                                                    {subAdmin.firstname} {subAdmin.lastname}
                                                </TableCell>
                                                <TableCell>{subAdmin.email}</TableCell>
                                                <TableCell>
                                                    {subAdmin.config?.referralCode ? (
                                                        <Badge variant="outline" className="gap-1">
                                                            <Crown className="h-3 w-3" />
                                                            {subAdmin.config.referralCode}
                                                        </Badge>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary" className="gap-1">
                                                        <Users className="h-3 w-3" />
                                                        {subAdmin.managedClientsCount}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={subAdmin.status === 'activated' ? 'default' : 'destructive'}
                                                    >
                                                        {subAdmin.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {new Date(subAdmin.createdAt).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleStatusToggle(subAdmin._id, subAdmin.status)}
                                                        >
                                                            {subAdmin.status === 'activated' ? (
                                                                <>
                                                                    <XCircle className="h-4 w-4 mr-1" />
                                                                    Suspend
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <CheckCircle className="h-4 w-4 mr-1" />
                                                                    Activate
                                                                </>
                                                            )}
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="destructive"
                                                            onClick={() => {
                                                                setSelectedSubAdmin(subAdmin);
                                                                setDeleteDialogOpen(true);
                                                            }}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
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
                                {subAdmins.map((subAdmin) => (
                                    <Card key={subAdmin._id} className="overflow-hidden">
                                        <CardHeader className="pb-3">
                                            <div className="flex justify-between items-start">
                                                <div className="flex-1">
                                                    <CardTitle className="text-base font-semibold">
                                                        {subAdmin.firstname} {subAdmin.lastname}
                                                    </CardTitle>
                                                    <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                                                        <Mail className="h-3 w-3" />
                                                        <span className="truncate">{subAdmin.email}</span>
                                                    </div>
                                                </div>
                                                <Badge
                                                    variant={subAdmin.status === 'activated' ? 'default' : 'destructive'}
                                                    className="ml-2"
                                                >
                                                    {subAdmin.status}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0 space-y-3">
                                            {/* Info Grid */}
                                            <div className="grid grid-cols-2 gap-3 text-sm">
                                                <div>
                                                    <p className="text-muted-foreground text-xs mb-1">Referral Code</p>
                                                    {subAdmin.config?.referralCode ? (
                                                        <Badge variant="outline" className="gap-1 text-xs">
                                                            <Crown className="h-3 w-3" />
                                                            {subAdmin.config.referralCode}
                                                        </Badge>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-muted-foreground text-xs mb-1">Managed Clients</p>
                                                    <Badge variant="secondary" className="gap-1 text-xs">
                                                        <Users className="h-3 w-3" />
                                                        {subAdmin.managedClientsCount}
                                                    </Badge>
                                                </div>
                                            </div>

                                            {/* Created Date */}
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                <Calendar className="h-3 w-3" />
                                                <span>Created: {new Date(subAdmin.createdAt).toLocaleDateString()}</span>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-2 pt-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="flex-1"
                                                    onClick={() => handleStatusToggle(subAdmin._id, subAdmin.status)}
                                                >
                                                    {subAdmin.status === 'activated' ? (
                                                        <>
                                                            <XCircle className="h-4 w-4 mr-1" />
                                                            Suspend
                                                        </>
                                                    ) : (
                                                        <>
                                                            <CheckCircle className="h-4 w-4 mr-1" />
                                                            Activate
                                                        </>
                                                    )}
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => {
                                                        setSelectedSubAdmin(subAdmin);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                >
                                                    <Trash2 className="h-4 w-4" />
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

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent className="max-w-[90vw] sm:max-w-lg">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-base sm:text-lg">Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription className="text-sm">
                            This will permanently delete the sub-admin account for{' '}
                            <strong>
                                {selectedSubAdmin?.firstname} {selectedSubAdmin?.lastname}
                            </strong>
                            . This action cannot be undone.
                            {selectedSubAdmin && selectedSubAdmin.managedClientsCount > 0 && (
                                <span className="block mt-2 text-red-600 font-semibold">
                                    Warning: This sub-admin manages {selectedSubAdmin.managedClientsCount} client(s).
                                </span>
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                        <AlertDialogCancel className="w-full sm:w-auto">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteSubAdmin}
                            className="bg-red-600 hover:bg-red-700 w-full sm:w-auto"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
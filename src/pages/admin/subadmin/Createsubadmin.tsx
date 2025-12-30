import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { CalendarIcon, Eye, EyeOff, Phone, User, Mail, Lock, Globe, Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { DatePicker } from "@/components/ui/date-picker";
import { toast } from "sonner";
import LocationSelector from "@/components/ui/location-input";
import { PhoneInput } from "@/components/ui/phone-input";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Security utility functions
const escapeHtml = (unsafe: string): string => {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
};

const sanitizeName = (input: string): string => {
    return escapeHtml(input)
        .replace(/[^a-zA-Z\s'\-]/g, '')
        .trim()
        .slice(0, 50);
};

// Enhanced form schema with security validations
const formSchema = z.object({
    firstname: z.string()
        .min(1, "First name is required")
        .max(50, "First name too long")
        .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, hyphens and apostrophes allowed"),

    lastname: z.string()
        .min(1, "Last name is required")
        .max(50, "Last name too long")
        .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, hyphens and apostrophes allowed"),

    country: z.tuple([z.string(), z.string().optional()]),

    phone: z.string()
        .min(10, "Enter a valid phone number")
        .regex(/^[\d\s\-\+\(\)]+$/, "Invalid phone number format"),

    dateofbirth: z.date({ required_error: "Date of birth is required" }),

    email: z.string()
        .email("Invalid email format")
        .max(254, "Email too long"),

    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(32, "Password too long")
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase and number"),

    confirmPassword: z.string()
        .min(8, "Please confirm your password")
        .max(32, "Password too long"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"]
});

export default function CreateSubAdmin() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [countryName, setCountryName] = useState<string>("");
    const [stateName, setStateName] = useState<string>("");

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            dateofbirth: new Date(),
            firstname: "",
            lastname: "",
            phone: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            setIsSubmitting(true);
            const token = localStorage.getItem('adminToken');

            const response = await fetch(`${API_BASE_URL}/api/admin/subadmin/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    firstname: sanitizeName(values.firstname),
                    lastname: sanitizeName(values.lastname),
                    email: escapeHtml(values.email.toLowerCase().trim()),
                    phone: values.phone.replace(/[^\d\+\-\s\(\)]/g, ''),
                    password: values.password,
                    country: [sanitizeName(countryName), sanitizeName(stateName)],
                    dateofbirth: values.dateofbirth
                }),
            });

            const data = await response.json();

            if (data.success) {
                toast.success("Sub-admin created successfully!", {
                    duration: 3000
                });

                // Reset form
                form.reset();

                // Navigate back to sub-admin management page after a short delay
                setTimeout(() => {
                    navigate('/admin/subadmin/management');
                }, 1500);
            } else {
                toast.error(data.message || "Failed to create sub-admin. Please try again.");
            }
        } catch (error) {
            console.error("Sub-admin creation error", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="min-h-screen w-full bg-background overflow-x-hidden pb-12 rounded-md">


            {/* Main Content Container */}
            {/* <div className="relative z-10 w-full px-4 py-6 md:py-8 lg:py-12 border-rounded-lg"> */}

            <div className="max-w-4xl mx-auto">

                <Card className="w-full shadow-2xl border-0 bg-card">
                    <CardHeader className="space-y-4 pb-6 md:pb-8">
                        {/* Back Button at top of card */}
                        <div className="flex justify-start p-4">
                            <button
                                onClick={() => navigate('/admin/subadmin/management')}
                                className="flex bg-card px-4 py-2 border-2 rounded-sm items-center gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back
                            </button>
                        </div>

                        {/* Centered header content */}
                        <div className="text-center space-y-4 pt-2">
                            <div className="mx-auto w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                                <Shield className="w-6 h-6 md:w-8 md:h-8 text-white" />
                            </div>
                            <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Create Sub-Administrator
                            </CardTitle>
                            <CardDescription className="text-base md:text-lg text-muted-foreground px-2">
                                Create a new sub-administrator account with referral capabilities
                            </CardDescription>
                        </div>
                    </CardHeader>

                    <CardContent className="px-4 md:px-8 pb-6 md:pb-8">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
                                {/* Name Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    <FormField
                                        control={form.control}
                                        name="firstname"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                    <User className="w-4 h-4" />
                                                    First Name
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter first name"
                                                        className="h-10 md:h-12 bg-background/50 text-sm md:text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage className="text-xs md:text-sm" />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="lastname"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                    <User className="w-4 h-4" />
                                                    Last Name
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter last name"
                                                        className="h-10 md:h-12 bg-background/50 text-sm md:text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage className="text-xs md:text-sm" />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Location */}
                                <FormField
                                    control={form.control}
                                    name="country"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                <Globe className="w-4 h-4" />
                                                Location
                                            </FormLabel>
                                            <FormControl>
                                                <div className="min-h-[40px] md:min-h-[48px]">
                                                    <LocationSelector
                                                        onCountryChange={(country) => {
                                                            setCountryName(country?.name || "");
                                                            form.setValue(field.name, [country?.name || "", stateName || ""]);
                                                        }}
                                                        onStateChange={(state) => {
                                                            setStateName(state?.name || "");
                                                            form.setValue(field.name, [countryName || "", state?.name || ""]);
                                                        }}
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage className="text-xs md:text-sm" />
                                        </FormItem>
                                    )}
                                />

                                {/* Phone and Date */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                    <Phone className="w-4 h-4" />
                                                    Phone Number
                                                </FormLabel>
                                                <FormControl>
                                                    <PhoneInput
                                                        placeholder="Enter phone number"
                                                        defaultCountry="IN"
                                                        className="h-10 md:h-12"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage className="text-xs md:text-sm" />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="dateofbirth"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                    <CalendarIcon className="w-4 h-4" />
                                                    Date of Birth
                                                </FormLabel>
                                                <FormControl>
                                                    <DatePicker
                                                        value={field.value}
                                                        onChange={field.onChange}
                                                        className="h-10 md:h-12 w-full"
                                                    />
                                                </FormControl>
                                                <FormMessage className="text-xs md:text-sm" />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Email */}
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                <Mail className="w-4 h-4" />
                                                Email Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter email address"
                                                    type="email"
                                                    className="h-10 md:h-12 bg-background/50 text-sm md:text-base"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage className="text-xs md:text-sm" />
                                        </FormItem>
                                    )}
                                />

                                {/* Password Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                    <Lock className="w-4 h-4" />
                                                    Password
                                                </FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <Input
                                                            placeholder="Create a strong password"
                                                            type={showPassword ? "text" : "password"}
                                                            className="h-10 md:h-12 bg-background/50 pr-10 text-sm md:text-base"
                                                            {...field}
                                                        />
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="sm"
                                                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                        >
                                                            {showPassword ? (
                                                                <EyeOff className="h-4 w-4" />
                                                            ) : (
                                                                <Eye className="h-4 w-4" />
                                                            )}
                                                        </Button>
                                                    </div>
                                                </FormControl>
                                                <FormMessage className="text-xs md:text-sm" />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="confirmPassword"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 text-sm md:text-base">
                                                    <Lock className="w-4 h-4" />
                                                    Confirm Password
                                                </FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <Input
                                                            placeholder="Confirm password"
                                                            type={showConfirmPassword ? "text" : "password"}
                                                            className="h-10 md:h-12 bg-background/50 pr-10 text-sm md:text-base"
                                                            {...field}
                                                        />
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="sm"
                                                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                        >
                                                            {showConfirmPassword ? (
                                                                <EyeOff className="h-4 w-4" />
                                                            ) : (
                                                                <Eye className="h-4 w-4" />
                                                            )}
                                                        </Button>
                                                    </div>
                                                </FormControl>
                                                <FormMessage className="text-xs md:text-sm" />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    className="w-full h-10 md:h-12 text-base md:text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 mt-6"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Creating Sub-Admin...
                                        </div>
                                    ) : (
                                        "Create Sub-Admin Account"
                                    )}
                                </Button>

                                {/* Cancel Link */}
                                {/* <div className="text-center pt-4">
                                        <Button
                                            type="button"
                                            variant="link"
                                            className="p-0 h-auto font-semibold text-muted-foreground hover:text-foreground text-sm md:text-base"
                                            onClick={() => navigate('/admin/subadmin/management')}
                                        >
                                            Cancel and go back
                                        </Button>
                                    </div> */}
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
            {/* </div> */}
        </div>
    );
}
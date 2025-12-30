interface UserData {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
    isEmailVerified: boolean;
}

/**
 * Handles client impersonation by admin or sub-admin
 * 
 * @param clientToken JWT token for the client
 * @param userData Client user data
 */
export const impersonateClient = (clientToken: string, userData: UserData) => {
    // Store the client token in localStorage
    localStorage.setItem('clientToken', clientToken);
    localStorage.setItem('clientUser', JSON.stringify(userData));

    // Flag to indicate impersonation mode
    localStorage.setItem('isImpersonated', 'true');

    // Check which type of admin is impersonating
    const adminToken = localStorage.getItem('adminToken');
    const subAdminToken = localStorage.getItem('subadminToken');

    if (adminToken) {
        // Admin is impersonating
        const adminUser = localStorage.getItem('adminUser');
        if (adminUser) {
            localStorage.setItem('impersonatorType', 'admin');
        }
    } else if (subAdminToken) {
        // Sub-admin is impersonating
        const subAdminUser = localStorage.getItem('subadminUser');
        if (subAdminUser) {
            localStorage.setItem('impersonatorType', 'subadmin');
            // Store sub-admin info for banner
            localStorage.setItem('adminToken', subAdminToken);
            localStorage.setItem('adminUser', subAdminUser);
        }
    }

    // Open client dashboard in a new tab
    const clientUrl = `${window.location.origin}/client`;
    window.open(clientUrl, '_blank');
};

/**
 * Ends client impersonation and returns to appropriate admin/sub-admin state
 */
export const endImpersonation = () => {
    const impersonatorType = localStorage.getItem('impersonatorType');

    // Remove client-specific items
    localStorage.removeItem('clientToken');
    localStorage.removeItem('clientUser');
    localStorage.removeItem('isImpersonated');

    if (impersonatorType === 'subadmin') {
        // Return to sub-admin panel
        const subAdminToken = localStorage.getItem('adminToken');
        const subAdminUser = localStorage.getItem('adminUser');

        if (subAdminToken && subAdminUser) {
            localStorage.setItem('subadminToken', subAdminToken);
            localStorage.setItem('subadminUser', subAdminUser);
        }

        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        localStorage.removeItem('impersonatorType');

        window.location.href = `${window.location.origin}/subadmin`;
    } else {
        // Return to admin panel
        localStorage.removeItem('impersonatorType');
        window.location.href = `${window.location.origin}/admin`;
    }
};

/**
 * Check if current session is an impersonation
 */
export const isImpersonationActive = (): boolean => {
    return localStorage.getItem('isImpersonated') === 'true';
};

/**
 * Get impersonation info for UI display
 */
export const getImpersonationInfo = () => {
    if (!isImpersonationActive()) {
        return null;
    }

    try {
        const clientUser = JSON.parse(localStorage.getItem('clientUser') || '{}');
        const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');
        const impersonatorType = localStorage.getItem('impersonatorType');

        return {
            clientName: `${clientUser.firstname} ${clientUser.lastname}`,
            clientEmail: clientUser.email,
            adminName: `${adminUser.firstname} ${adminUser.lastname}`,
            adminRole: impersonatorType === 'subadmin' ? 'Sub-Admin' : 'Admin'
        };
    } catch (error) {
        console.error('Error parsing impersonation info', error);
        return null;
    }
};
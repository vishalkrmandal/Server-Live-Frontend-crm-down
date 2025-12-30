import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const ImpersonationBanner: React.FC = () => {
    const { isImpersonated, impersonationInfo, endImpersonation } = useAuth();
    const [visible, setVisible] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setVisible(isImpersonated && !!impersonationInfo);
    }, [isImpersonated, impersonationInfo]);

    if (!visible || !impersonationInfo) {
        return null;
    }

    return (
        <div className="bg-amber-500 text-white py-1 px-4 flex items-center justify-between">
            <div className="flex items-center text-xs md:text-sm">
                <span className="font-bold mr-2">{impersonationInfo.adminRole} Session:</span>
                <span className="md:ml-40">
                    You are viewing {impersonationInfo.clientName}'s account ({impersonationInfo.clientEmail})
                </span>
                <span className="mx-1 hidden md:inline">
                    as {impersonationInfo.adminRole.toLowerCase()} {impersonationInfo.adminName}
                </span>
            </div>
            <button
                onClick={() => {
                    endImpersonation(navigate);
                    window.close();
                }}
                className="bg-white text-amber-500 px-2 py-1 rounded-sm hover:bg-amber-50 transition-colors flex items-center text-xs whitespace-nowrap"
            >
                <span>Exit Client</span>
                <X size={12} />
            </button>
        </div>
    );
};

export default ImpersonationBanner;
import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react'; // Adjust imports based on your icons

interface ToastProps {
    show: boolean;
    type: 'success' | 'error';
    message: string;
}

const Toast: React.FC<ToastProps> = ({ show, type, message }) => {
    if (!show) return null;

    return (
        <div
            className={`fixed top-4 right-4 z-50 flex items-center gap-2 rounded-lg p-4 shadow-lg ${type === 'success' ? 'bg-green-300' : 'bg-red-300'
                } text-white animate-in fade-in slide-in-from-top-5`}
        >
            {type === 'success' ? (
                <CheckCircle2 className="h-5 w-5" />
            ) : (
                <XCircle className="h-5 w-5" />
            )}
            <span>{message}</span>
        </div>
    );
};

export default Toast;
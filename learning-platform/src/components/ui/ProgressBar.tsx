import * as React from 'react';

export interface ProgressBarProps {
    value: number;
    max?: number;
    variant?: 'primary' | 'success' | 'warning' | 'error';
    size?: 'sm' | 'md' | 'lg';
    showLabel?: boolean;
    label?: string;
    className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    value,
    max = 100,
    variant = 'primary',
    size = 'md',
    showLabel = true,
    label,
    className = '',
}) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const variantStyles = {
        primary: 'bg-gradient-to-r from-blue-600 to-blue-700',
        success: 'bg-gradient-to-r from-green-600 to-green-700',
        warning: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
        error: 'bg-gradient-to-r from-red-600 to-red-700',
    };

    const sizeStyles = {
        sm: 'h-1.5',
        md: 'h-2.5',
        lg: 'h-4',
    };

    return (
        <div className={`w-full ${className}`}>
            {(showLabel || label) && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {label || 'Progress'}
                    </span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        {Math.round(percentage)}%
                    </span>
                </div>
            )}
            <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner ${sizeStyles[size]}`}>
                <div
                    className={`${variantStyles[variant]} ${sizeStyles[size]} rounded-full transition-all duration-500 ease-out shadow-sm`}
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={max}
                />
            </div>
        </div>
    );
};

ProgressBar.displayName = 'ProgressBar';

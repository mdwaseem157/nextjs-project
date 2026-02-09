import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'elevated' | 'outlined';
    hover?: boolean;
    children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ variant = 'default', hover, children, className = '', ...props }, ref) => {
        const baseStyles = 'rounded-2xl p-6 transition-all duration-200';

        const variantStyles = {
            default: 'bg-white dark:bg-gray-900 shadow-md border border-gray-100 dark:border-gray-800',
            elevated: 'bg-white dark:bg-gray-900 shadow-xl',
            outlined: 'bg-transparent border-2 border-gray-300 dark:border-gray-700',
        };

        const hoverStyles = hover
            ? 'hover:shadow-2xl hover:-translate-y-1 cursor-pointer'
            : '';

        return (
            <div
                ref={ref}
                className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

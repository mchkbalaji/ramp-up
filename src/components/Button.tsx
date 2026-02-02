import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    className?: string;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    className = '',
    children,
    ...props
}) => {
    const baseStyles = "font-medium py-3 px-8 rounded-full transition-all duration-300 ease-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2";

    const variants = {
        primary: "bg-black text-white hover:bg-zinc-800 shadow-lg hover:shadow-xl hover:text-white",
        secondary: "bg-gray-100 text-black hover:bg-gray-200",
        outline: "border-2 border-black text-black hover:bg-black/5",
        ghost: "text-black hover:bg-gray-100",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

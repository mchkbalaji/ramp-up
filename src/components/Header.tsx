import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';

export const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToEmail = () => {
        const emailForm = document.getElementById('email-form');
        if (emailForm) {
            emailForm.scrollIntoView({ behavior: 'smooth' });
            // Optional: focus the input
            const emailInput = document.getElementById('email-input');
            if (emailInput) {
                emailInput.focus();
            }
        }
        setIsOpen(false); // Close mobile menu if open
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <span className="text-black font-bold text-2xl tracking-tighter">RampUp</span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#subscription" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">Subscription</a>
                        <a href="#marketplace" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">Marketplace</a>
                        <a href="#login" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">Login</a>
                        <Button variant="primary" className="py-2 px-6 text-sm" onClick={scrollToEmail}>Get Started</Button>
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-black hover:text-gray-600 transition-colors">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
                        <a href="#subscription" className="text-black text-lg font-medium hover:text-gray-600 py-2">Subscription</a>
                        <a href="#marketplace" className="text-black text-lg font-medium hover:text-gray-600 py-2">Marketplace</a>
                        <a href="#login" className="text-black text-lg font-medium hover:text-gray-600 py-2">Login</a>
                        <Button variant="primary" className="w-full max-w-xs" onClick={scrollToEmail}>Get Started</Button>
                    </div>
                </div>
            )}
        </header>
    );
};

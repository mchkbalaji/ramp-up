import React, { Suspense } from 'react';
import { Button } from './Button';
import { DumbbellModel } from './DumbbellModel';

export const Hero: React.FC = () => {
    const scrollToEmail = () => {
        const emailForm = document.getElementById('email-form');
        if (emailForm) {
            emailForm.scrollIntoView({ behavior: 'smooth' });
            document.getElementById('email-input')?.focus();
        }
    };

    return (
        <section className="relative min-h-[90vh] flex items-center justify-start bg-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid md:grid-cols-2 gap-12 items-center">

                <div className="text-left space-y-8">
                    <h1 className="text-6xl md:text-8xl font-bold text-black tracking-tight leading-[0.9]">
                        EVOLVE <br />
                        YOUR <br />
                        HOME GYM.
                    </h1>

                    <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                        The smartest way to build strength. Swap weights seamlessly. Sell unused gear. Join the sustainable fitness revolution.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button className="text-lg px-8 py-4" onClick={scrollToEmail}>Start Your Upgrade</Button>
                        <Button variant="outline" className="text-lg px-8 py-4" onClick={scrollToEmail}>Explore Marketplace</Button>
                    </div>
                </div>

                {/* Right side - 3D Model */}
                <div className="hidden md:flex justify-center items-center relative h-[600px]">
                    <Suspense fallback={<div className="animate-pulse w-64 h-64 bg-gray-100 rounded-full"></div>}>
                        <DumbbellModel />
                    </Suspense>
                </div>

            </div>
        </section>
    );
};

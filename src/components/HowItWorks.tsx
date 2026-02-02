import React from 'react';

export const HowItWorks: React.FC = () => {
    const steps = [
        { title: "Subscribe", desc: "Choose your starting weight and plan." },
        { title: "Train", desc: "Use the equipment as long as you need." },
        { title: "Swap", desc: "Request heavier weights instantly." },
        { title: "Return", desc: "Send back what you don't use." },
    ];

    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">How It Works</h2>
                    <p className="text-xl text-gray-500">Simple steps to endless progress.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-6">
                            <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl font-bold mb-6">
                                {index + 1}
                            </div>
                            <h3 className="text-xl font-bold text-black mb-2">{step.title}</h3>
                            <p className="text-gray-500">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

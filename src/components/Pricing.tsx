import React from 'react';
import { Button } from './Button';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
    const plans = [
        {
            name: "Starter",
            price: "$39",
            period: "/month",
            desc: "Perfect for beginners exploring home fitness.",
            features: ["Up to 15kg dumbbells", "1 Swap per month", "Access to Marketplace", "Basic coaching app"],
            featured: false
        },
        {
            name: "Pro",
            price: "$59",
            period: "/month",
            desc: "The standard for serious home gains.",
            features: ["Up to 30kg dumbbells", "Unlimited Swaps", "Priority Marketplace access", "Pro coaching app", "Free gear delivery"],
            featured: true
        },
        {
            name: "Elite",
            price: "$89",
            period: "/month",
            desc: "Maximum weight, maximum flexibility.",
            features: ["Up to 50kg dumbbells", "Unlimited Swaps", "Early access to drops", "1-on-1 Virtual Coaching", "Premium gear set included"],
            featured: false
        }
    ];

    const scrollToEmail = () => {
        const emailForm = document.getElementById('email-form');
        if (emailForm) {
            emailForm.scrollIntoView({ behavior: 'smooth' });
            document.getElementById('email-input')?.focus();
        }
    };

    return (
        <section id="subscription" className="py-12 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">Choose Your Ramp</h2>
                    <p className="text-xl text-gray-500">Flexible plans that grow with you.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-start">
                    {plans.map((plan, index) => (
                        <div key={index} className={`relative p-8 rounded-3xl border ${plan.featured ? 'border-black bg-black text-white shadow-2xl scale-105 z-10' : 'border-gray-200 bg-white text-black hover:border-black/30'} transition-all duration-300`}>

                            {plan.featured && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>}

                            <div className="mb-8">
                                <h3 className={`text-xl font-bold mb-2 ${plan.featured ? 'text-white' : 'text-black'}`}>{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold">{plan.price}</span>
                                    <span className={`text-sm ${plan.featured ? 'text-gray-400' : 'text-gray-500'}`}>{plan.period}</span>
                                </div>
                                <p className={`mt-4 text-sm ${plan.featured ? 'text-gray-400' : 'text-gray-500'}`}>{plan.desc}</p>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm">
                                        <Check size={18} className={plan.featured ? 'text-white' : 'text-black'} />
                                        <span className={plan.featured ? 'text-gray-300' : 'text-gray-600'}>{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button variant={plan.featured ? 'secondary' : 'primary'} className="w-full" onClick={scrollToEmail}>
                                Get {plan.name}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

import React from 'react';
import { Dumbbell, RefreshCw, ShoppingCart, Recycle, ArrowRight, Bike } from 'lucide-react';

export const Features: React.FC = () => {
    return (
        <section id="features" className="py-12 bg-white relative border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Card 1: Subscription */}
                    <div className="group relative bg-gray-50 border border-gray-100 rounded-3xl p-8 overflow-hidden hover:border-black/10 transition-colors duration-300">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Dumbbell size={120} className="text-black" />
                        </div>

                        <h3 className="text-3xl font-bold text-black mb-2">Dumbbell Subscription</h3>
                        <p className="text-gray-500 text-lg mb-8">Outgrow Your Strength</p>

                        <div className="space-y-6 mb-12">
                            <FeatureItem icon={<RefreshCw />} text="Seamless weight exchange" />
                            <FeatureItem icon={<ArrowRight />} text="Effortless upgrades" />
                            <FeatureItem icon={<Dumbbell />} text="Delivered to your door" />
                        </div>

                        {/* Visual: Progression */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 flex items-center justify-between shadow-sm">
                            <WeightCircle weight="5kg" />
                            <div className="h-0.5 flex-1 bg-gray-200 mx-2 relative">
                                <div className="absolute right-0 -top-1 w-2 h-2 bg-gray-300 rotate-45 border-t border-r border-white"></div>
                            </div>
                            <WeightCircle weight="7.5kg" />
                            <div className="h-0.5 flex-1 bg-gray-200 mx-2 relative">
                                <div className="absolute right-0 -top-1 w-2 h-2 bg-gray-300 rotate-45 border-t border-r border-white"></div>
                            </div>
                            <WeightCircle weight="10kg" active />
                        </div>
                    </div>

                    {/* Card 2: Marketplace */}
                    <div className="group relative bg-gray-50 border border-gray-100 rounded-3xl p-8 overflow-hidden hover:border-black/10 transition-colors duration-300">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Bike size={120} className="text-black" />
                        </div>

                        <h3 className="text-3xl font-bold text-black mb-2">Gear Marketplace</h3>
                        <p className="text-gray-500 text-lg mb-8">Used Gear, New Power</p>

                        <div className="space-y-6 mb-12">
                            <FeatureItem icon={<Bike />} text="Buy & Sell used accessories" />
                            <FeatureItem icon={<Recycle />} text="Sustainably connect" />
                            <FeatureItem icon={<ArrowRight />} text="Local fitness community" />
                        </div>

                        {/* Visual: Cart + Recycle */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 flex items-center justify-center gap-6 shadow-sm">
                            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-black">
                                <ShoppingCart size={24} />
                            </div>
                            <RefreshCw className="text-gray-400 animate-spin-slow" size={32} />
                            <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-white border border-black hover:scale-105 transition-transform">
                                <span className="font-bold text-xl">$</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

const FeatureItem = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex items-center gap-4 text-gray-600">
        <div className="text-black">
            {React.cloneElement(icon as React.ReactElement<any>, { size: 20 })}
        </div>
        <span className="text-lg">{text}</span>
    </div>
);

const WeightCircle = ({ weight, active }: { weight: string, active?: boolean }) => (
    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold border ${active ? 'border-black bg-black text-white shadow-md' : 'border-gray-200 text-gray-400 bg-gray-50'}`}>
        {weight}
    </div>
);

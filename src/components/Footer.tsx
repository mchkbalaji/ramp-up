import React from 'react';
import { Button } from './Button';


export const Footer: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [status, setStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

    const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('idle');

        const form = e.target as HTMLFormElement;
        const data = new FormData(form);

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                body: data,
                mode: 'no-cors' // Required for Google Apps Script to work without CORS complex setup
            });
            setStatus('success');
            form.reset();
        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <footer className="bg-black py-12 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid md:grid-cols-2 gap-8 mb-20 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Join the Movement.
                        </h2>
                        <p className="text-gray-400 text-lg max-w-md">
                            Your active response encourages us to build RampUp much faster.
                        </p>
                    </div>

                    <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                        {status === 'success' ? (
                            <div className="text-center py-8">
                                <div className="text-2xl mb-2">🙏</div>
                                <h3 className="text-xl font-bold text-white mb-2">Thank you for your support!</h3>
                                <p className="text-gray-400">We'll keep you posted.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-4 text-sm text-gray-500 hover:text-white underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form id="email-form" className="flex flex-col gap-4" onSubmit={handleSubmit}>
                                <input
                                    id="email-input"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="Enter your email"
                                    className="w-full bg-transparent border-b-2 border-white/20 py-3 text-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors"
                                />
                                <textarea
                                    name="message"
                                    placeholder="Your suggestions (Optional)"
                                    rows={2}
                                    className="w-full bg-transparent border-b-2 border-white/20 py-3 text-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors resize-none"
                                />
                                <div className="pt-2">
                                    <Button
                                        variant="secondary"
                                        className={`w-full sm:w-auto ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Subscribe'}
                                    </Button>
                                </div>
                                {status === 'error' && (
                                    <p className="text-red-400 text-sm mt-2">Something went wrong. Please try again.</p>
                                )}
                            </form>
                        )}
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                    <span>© 2026 RampUp. All rights reserved.</span>
                </div>

            </div>
        </footer>
    );
};

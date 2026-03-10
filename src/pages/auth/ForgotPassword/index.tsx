import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, ChevronLeft } from 'lucide-react';
import { useTranslation } from '../../../hooks/useTranslation';

const ForgotPassword: React.FC = () => {
    const t = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSent(true);
        }, 1500);
    };

    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-black tracking-tighter italic text-text-heading">{t.resetPassword.split(' ')[0]} <span className="text-primary italic">{t.resetPassword.split(' ')[1]}</span></h2>
                <p className="text-text-secondary mt-2 font-bold">{t.enterEmailToReset}</p>
            </div>

            {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-text-description uppercase tracking-widest ml-1">{t.emailAddress}</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-description group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="email"
                                required
                                placeholder="name@example.com"
                                className="w-full bg-white border border-gray-100 rounded-[12px] py-4 pl-12 pr-4 focus:border-primary outline-none transition-all placeholder:text-text-description font-bold text-text-primary shadow-sm"
                            />
                        </div>
                    </div>

                    <button
                        disabled={isLoading}
                        className="w-full py-5 bg-primary hover:bg-primary-dark text-black font-black rounded-[12px] transition-all shadow-lg shadow-primary/20 flex items-center justify-center group active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <>
                                {t.sendResetLink}
                                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                            </>
                        )}
                    </button>
                </form>
            ) : (
                <div className="text-center py-8 space-y-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary border border-primary/20">
                        <Mail size={32} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-black text-text-heading italic tracking-tighter">{t.checkYourInbox}</h3>
                        <p className="text-text-secondary text-sm font-bold">{t.sentResetLinkMsg}</p>
                    </div>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full py-4 bg-primary/10 hover:bg-primary/20 text-primary font-black rounded-[12px] transition-all"
                    >
                        {t.backToSignIn}
                    </button>
                </div>
            )}

            {!isSent && (
                <div className="text-center pt-4">
                    <Link to="/login" className="text-text-secondary text-sm font-bold flex items-center justify-center hover:text-primary transition-colors">
                        <ChevronLeft size={16} className="mr-1" />
                        {t.backToSignIn}
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ForgotPassword;

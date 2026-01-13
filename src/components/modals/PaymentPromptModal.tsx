import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCardIcon, SmartphoneIcon, GlobeIcon, ArrowLeftIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

interface PaymentPromptModalProps {
    isOpen: boolean;
    onClose: () => void;
    onComplete: (method: string, details?: any) => void;
    amount: string;
}

export function PaymentPromptModal({
    isOpen,
    onClose,
    onComplete,
    amount
}: PaymentPromptModalProps) {
    const { currency } = useData();
    const [selectedMethod, setSelectedMethod] = useState<'card' | 'mobile' | 'paypal' | null>(null);

    // Card payment fields
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');

    // Mobile money fields
    const [mobileProvider, setMobileProvider] = useState<'airtel' | 'mtn' | null>(null);
    const [mobileNumber, setMobileNumber] = useState('');

    const currencySymbol = currency === 'USD' ? '$' : 'K';

    const handleBack = () => {
        setSelectedMethod(null);
        setCardNumber('');
        setCardName('');
        setExpiryDate('');
        setCvv('');
        setMobileProvider(null);
        setMobileNumber('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        let method = '';
        let details = {};

        if (selectedMethod === 'card') {
            method = 'Card';
            details = { cardNumber: `****${cardNumber.slice(-4)}`, cardName };
        } else if (selectedMethod === 'mobile' && mobileProvider) {
            method = `Mobile Money (${mobileProvider.toUpperCase()})`;
            details = { provider: mobileProvider, number: mobileNumber };
        } else if (selectedMethod === 'paypal') {
            method = 'PayPal';
        }

        onComplete(method, details);
        handleBack();
    };

    const handleClose = () => {
        handleBack();
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                    onClick={handleClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={e => e.stopPropagation()}
                        className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 max-h-[90vh] overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                {selectedMethod ? 'Payment Details' : 'Select Payment Method'}
                            </h3>
                            <p className="text-slate-600">
                                {selectedMethod ? `Complete your ${currencySymbol}${amount} payment` : 'How would you like to pay?'}
                            </p>
                        </div>

                        {/* Method Selection */}
                        {!selectedMethod && (
                            <div className="grid grid-cols-1 gap-3">
                                <button
                                    onClick={() => setSelectedMethod('card')}
                                    className="p-4 border-2 border-slate-200 rounded-2xl flex items-center gap-4 hover:border-blue-500 hover:bg-blue-50 transition-all group"
                                >
                                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                        <CreditCardIcon className="w-5 h-5" />
                                    </div>
                                    <span className="font-bold text-slate-700">Bank Card</span>
                                </button>

                                <button
                                    onClick={() => setSelectedMethod('mobile')}
                                    className="p-4 border-2 border-slate-200 rounded-2xl flex items-center gap-4 hover:border-amber-500 hover:bg-amber-50 transition-all group"
                                >
                                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                                        <SmartphoneIcon className="w-5 h-5" />
                                    </div>
                                    <div className="text-left">
                                        <span className="block font-bold text-slate-700">Mobile Money</span>
                                        <span className="text-xs text-slate-500">Airtel / MTN</span>
                                    </div>
                                </button>

                                <button
                                    onClick={() => setSelectedMethod('paypal')}
                                    className="p-4 border-2 border-slate-200 rounded-2xl flex items-center gap-4 hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
                                >
                                    <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                        <GlobeIcon className="w-5 h-5" />
                                    </div>
                                    <span className="font-bold text-slate-700">PayPal</span>
                                </button>
                            </div>
                        )}

                        {/* Card Payment Form */}
                        {selectedMethod === 'card' && (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-700">Card Number</label>
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                                        placeholder="1234 5678 9012 3456"
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                                        required
                                        maxLength={16}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-700">Cardholder Name</label>
                                    <input
                                        type="text"
                                        value={cardName}
                                        onChange={e => setCardName(e.target.value)}
                                        placeholder="JOHN DOE"
                                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all uppercase"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-slate-700">Expiry Date</label>
                                        <input
                                            type="text"
                                            value={expiryDate}
                                            onChange={e => {
                                                let value = e.target.value.replace(/\D/g, '');
                                                if (value.length >= 2) {
                                                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                                                }
                                                setExpiryDate(value);
                                            }}
                                            placeholder="MM/YY"
                                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                                            required
                                            maxLength={5}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-slate-700">CVV</label>
                                        <input
                                            type="text"
                                            value={cvv}
                                            onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                                            placeholder="123"
                                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all"
                                            required
                                            maxLength={3}
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2"
                                    >
                                        <ArrowLeftIcon className="w-4 h-4" />
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                    >
                                        Pay {currencySymbol}{amount}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* Mobile Money Form */}
                        {selectedMethod === 'mobile' && (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-700">Select Provider</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setMobileProvider('airtel')}
                                            className={`px-4 py-3 rounded-xl font-semibold transition-all ${mobileProvider === 'airtel'
                                                    ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                }`}
                                        >
                                            Airtel Money
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setMobileProvider('mtn')}
                                            className={`px-4 py-3 rounded-xl font-semibold transition-all ${mobileProvider === 'mtn'
                                                    ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg'
                                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                }`}
                                        >
                                            MTN MoMo
                                        </button>
                                    </div>
                                </div>

                                {mobileProvider && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="space-y-2"
                                    >
                                        <label className="block text-sm font-semibold text-slate-700">Mobile Number</label>
                                        <input
                                            type="tel"
                                            value={mobileNumber}
                                            onChange={e => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                            placeholder="0XXXXXXXXX"
                                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none transition-all"
                                            required
                                            maxLength={10}
                                        />
                                        <p className="text-xs text-slate-500">
                                            You will receive a prompt on your phone to authorize this payment
                                        </p>
                                    </motion.div>
                                )}

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2"
                                    >
                                        <ArrowLeftIcon className="w-4 h-4" />
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={!mobileProvider || !mobileNumber}
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Pay {currencySymbol}{amount}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* PayPal Form */}
                        {selectedMethod === 'paypal' && (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-6 text-center">
                                    <GlobeIcon className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
                                    <p className="text-slate-700 font-medium mb-2">
                                        You will be redirected to PayPal to complete your payment
                                    </p>
                                    <p className="text-sm text-slate-600">
                                        Amount: {currencySymbol}{amount}
                                    </p>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2"
                                    >
                                        <ArrowLeftIcon className="w-4 h-4" />
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                    >
                                        Continue to PayPal
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* Cancel Button (only shown on method selection) */}
                        {!selectedMethod && (
                            <button
                                onClick={handleClose}
                                className="w-full py-3 text-slate-500 font-semibold hover:text-slate-700"
                            >
                                Cancel
                            </button>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

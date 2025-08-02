import React, { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/api';
import { useStoreContext } from '../../contextApi/ContextApi';
import { RxCross2 } from 'react-icons/rx';

const CustomizePopUp = ({ open, setOpen, shortUrl, refetch }) => {
    const { token } = useStoreContext();
    const [customUrl, setCustomUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleClose = () => {
        setCustomUrl('');
        setLoading(false);
        setOpen(false);
    };

    const handleSubmit = async () => {
        if (!customUrl) {
            toast.error('Custom URL is required');
            return;
        }
        if (customUrl.length > 15) {
            toast.error('Custom URL must be 15 characters or fewer');
            return;
        }

        setLoading(true);
        try {
            const encodedUrl = encodeURIComponent(shortUrl);
            await api.put(
                `/api/urls/customize-shortUrl/${encodedUrl}`,
                { newShortUrl: customUrl },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        Authorization: 'Bearer ' + token,
                    },
                }
            );

            toast.success('Short URL customized successfully!');
            refetch();
            handleClose();
        } catch (error) {
            const status = error?.response?.status;
            const message = error?.response?.data?.error || 'Something went wrong';

            if (status === 413) {
                toast.error('URL is too long!');
            } else if (status === 400 || status === 409) {
                toast.error(message);
            } else {
                toast.error('Failed to customize short URL');
            }
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/70 backdrop-blur-sm">
            <div
                className="w-full max-w-md mx-auto bg-gray-900/90 backdrop-blur-md border border-gray-800 rounded-xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b border-gray-800">
                    <h2 className="text-lg font-semibold text-gray-100">Customize Short URL</h2>
                    <button
                        onClick={handleClose}
                        disabled={loading}
                        className="text-gray-500 hover:text-gray-300 disabled:opacity-50 transition-colors"
                    >
                        <RxCross2 className="text-2xl" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    <label htmlFor="customUrl" className="block text-sm font-medium text-gray-300 mb-1">
                        Custom Alias
                    </label>
                    <input
                        id="customUrl"
                        type="text"
                        placeholder="e.g., promo2024"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value.trim())}
                        disabled={loading}
                        className="w-full px-4 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-teal-600/40 focus:border-teal-500 disabled:bg-gray-800 disabled:cursor-not-allowed transition-all duration-200"
                        maxLength={15}
                    />
                    <p className="text-gray-500 text-xs mt-1 text-right">{customUrl.length}/15 characters</p>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 px-6 py-4 bg-gray-950/50 border-t border-gray-800">
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={loading}
                        className="px-5 py-2 text-gray-400 hover:text-gray-200 disabled:opacity-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                        className="px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium rounded-lg
                       hover:from-teal-500 hover:to-cyan-500 disabled:from-gray-600 disabled:to-gray-700
                       disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200
                       shadow-lg shadow-teal-900/20 flex items-center gap-2"
                    >
                        {loading ? (
                            <>
                                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Saving...
                            </>
                        ) : (
                            'Save'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomizePopUp;
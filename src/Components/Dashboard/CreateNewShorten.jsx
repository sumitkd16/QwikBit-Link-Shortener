// src/components/CreateNewShorten.jsx
import React, { useState } from 'react';
import { useStoreContext } from '../../contextApi/ContextApi';
import { useForm } from 'react-hook-form';
import api from '../../api/api';
import toast from 'react-hot-toast';
import { RxCross2 } from 'react-icons/rx';

const CreateNewShorten = ({ setOpen, refetch }) => {
    const { token } = useStoreContext();
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: { originalUrl: '' },
        mode: 'onTouched',
    });

    const createShortUrlHandler = async (data) => {
        setLoading(true);
        try {
            const { data: res } = await api.post('/api/urls/shorten', data, {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: 'Bearer ' + token,
                },
            });

            const shortenUrl = `${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${res.shortUrl}`;
            await navigator.clipboard.writeText(shortenUrl);
            toast.success('Short URL Copied to Clipboard', {
                position: 'top-center',
                className: 'mb-5',
                duration: 3000,
            });

            refetch();
            reset();
            setOpen(false);
        } catch (error) {
            toast.error('Create Short URL Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm">
            <form
                onSubmit={handleSubmit(createShortUrlHandler)}
                className="w-full max-w-md bg-[#111420] border border-gray-800/60 rounded-2xl shadow-2xl shadow-teal-900/20 p-6 sm:p-8 relative"
            >
                <h1 className="text-2xl md:text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300 mb-6">
                    Create New Short URL
                </h1>

                {/* URL Input */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Enter URL <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="url"
                        id="originalUrl"
                        placeholder="https://example.com"
                        {...register('originalUrl', {
                            required: 'URL is required',
                            pattern: {
                                value: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
                                message: 'Enter a valid URL',
                            },
                        })}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/60 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
                    />
                    {errors.originalUrl && (
                        <p className="text-red-500 text-sm mt-1">{errors.originalUrl.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-teal-500 hover:to-cyan-500 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-teal-900/30 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? 'Creating...' : 'Create Short URL'}
                </button>

                {/* Close Button */}
                <button
                    type="button"
                    onClick={() => setOpen(false)}
                    disabled={loading}
                    className="absolute top-4 right-4 text-gray-400 hover:text-teal-300 transition-colors disabled:opacity-50"
                    title="Close"
                >
                    <RxCross2 className="text-2xl" />
                </button>
            </form>
        </div>
    );
};

export default CreateNewShorten;
// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { useStoreContext } from '../contextApi/ContextApi';

const Loginpg = () => {
    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);
    const { setToken } = useStoreContext();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            username: '',
            password: '',
        },
        mode: 'onBlur',
        resolver: async (data) => {
            const errors = {};
            if (!data.username) errors.username = { type: 'required' };
            if (!data.password) errors.password = { type: 'required' };
            else if (data.password.length < 6) errors.password = { type: 'min' };
            return { errors, values: data };
        },
    });

    const loginHandler = async (data) => {
        setLoader(true);
        try {
            const { data: response } = await api.post('/api/auth/public/login', data);
            setToken(response.token);
            localStorage.setItem('JWT_TOKEN', response.token);
            toast.success('Login Successful!');
            reset();
            navigate('/dashboard');
        } catch (error) {
            const msg = error.response?.data?.message || 'Login Failed!';
            toast.error(msg);
        } finally {
            setLoader(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex justify-center items-center p-6 bg-gradient-dark">
            <form
                onSubmit={handleSubmit(loginHandler)}
                className="w-full max-w-md mx-auto rounded-xl overflow-hidden shadow-2xl"
                style={{
                    background: 'linear-gradient(145deg, #0f172a, #0a101e)',
                    border: '1px solid rgba(13, 148, 136, 0.2)',
                }}
            >
                {/* Header */}
                <div className="text-center py-8 px-6 border-b border-gray-800">
                    <h1 className="text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
              Welcome Back
            </span>
                    </h1>
                    <p className="text-gray-400 text-sm mt-2">Sign in to your QwikBit account</p>
                </div>

                {/* Form Fields */}
                <div className="p-6 space-y-5">
                    {/* Username */}
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
                            Username or Email
                        </label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username or email"
                            className="w-full px-4 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-teal-600/40 focus:border-teal-500 transition-all duration-200"
                            {...register('username')}
                        />
                        {errors.username && (
                            <p className="text-red-500 text-xs mt-1">Username is required</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-teal-600/40 focus:border-teal-500 transition-all duration-200"
                            {...register('password')}
                        />
                        {errors.password?.type === 'required' && (
                            <p className="text-red-500 text-xs mt-1">Password is required</p>
                        )}
                        {errors.password?.type === 'min' && (
                            <p className="text-red-500 text-xs mt-1">Password must be at least 6 characters</p>
                        )}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="p-6 pt-0">
                    <button
                        type="submit"
                        disabled={loader}
                        className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-lg
                       hover:from-teal-500 hover:to-cyan-500 transform hover:scale-[1.02] transition-all duration-300
                       disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:transform-none
                       shadow-lg shadow-teal-900/20 flex justify-center items-center"
                    >
                        {loader ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Signing In...
                            </>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </div>

                {/* Footer */}
                <div className="text-center pb-6 px-6 text-sm text-gray-400">
                    Don’t have an account?{' '}
                    <Link to="/register" className="text-teal-400 hover:text-cyan-300 transition font-medium underline">
                        Sign Up
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default Loginpg;
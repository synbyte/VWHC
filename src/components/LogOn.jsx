import React from 'react';
import { Warehouse, Lock, User, ChevronRight } from 'lucide-react';

const LogOn = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="bg-red-600 p-3 rounded-2xl shadow-xl shadow-red-200">
                        <Warehouse className="h-10 w-10 text-white" />
                    </div>
                </div>
                <h2 className="text-center text-3xl font-extrabold text-gray-900 tracking-tight">
                    Log on to your account
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Access your northwest logistics portal
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200 sm:rounded-3xl sm:px-10 border border-slate-100">
                    <form className="space-y-6" action="#" method="POST">
                        <div>
                            <label htmlFor="username" className="block text-sm font-bold text-gray-700 uppercase tracking-widest mb-2">
                                Username
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    required
                                    className="appearance-none block w-full pl-11 pr-3 py-4 border-2 border-slate-200 bg-slate-50 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-red-600 transition-all sm:text-sm shadow-inner"
                                    placeholder="Enter your username"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-bold text-gray-700 uppercase tracking-widest mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className="appearance-none block w-full pl-11 pr-3 py-4 border-2 border-slate-200 bg-slate-50 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-red-600 transition-all sm:text-sm shadow-inner"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-bold text-red-600 hover:text-red-500">
                                    Forgot password?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-lg text-lg font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all shadow-red-200 group"
                            >
                                Log On
                                <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={onBack}
                            className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            ← Back to homepage
                        </button>
                    </div>
                </div>

                <div className="mt-8 text-center text-xs text-gray-400 uppercase tracking-[0.2em]">
                    Vancouver Warehouse & Distribution Co.
                </div>
            </div>
        </div>
    );
};

export default LogOn;

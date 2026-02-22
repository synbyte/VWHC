import React from 'react';
import { Menu, X, Truck, Warehouse, FileText, Phone, ChevronRight } from 'lucide-react';

const Navbar = ({ onLogOnClick, onDirectoryClick }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center space-x-2">
                        <div className="bg-red-600 p-2 rounded-lg">
                            <Warehouse className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold tracking-tight text-gray-900 leading-none">VWDC</span>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold mt-1">Vancouver Warehouse</span>
                        </div>
                    </div>

                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#home" className="text-gray-600 hover:text-red-600 transition-colors font-medium">Home</a>
                        <a href="#services" className="text-gray-600 hover:text-red-600 transition-colors font-medium">Services</a>
                        <button onClick={onDirectoryClick} className="text-gray-600 hover:text-red-600 transition-colors font-medium">Directory</button>
                        <a href="#data" className="text-gray-600 hover:text-red-600 transition-colors font-medium">Data Integration</a>
                        <a href="#employment" className="text-gray-600 hover:text-red-600 transition-colors font-medium">Employment</a>
                        <button onClick={onLogOnClick} className="text-gray-600 hover:text-red-600 transition-colors font-medium">Log On</button>
                        <a href="#contact" className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-all font-semibold shadow-lg shadow-red-200">Contact Us</a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#home" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 border-b border-gray-50">Home</a>
                        <a href="#services" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 border-b border-gray-50">Services</a>
                        <button onClick={onDirectoryClick} className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 border-b border-gray-50">Directory</button>
                        <a href="#data" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 border-b border-gray-50">Data Integration</a>
                        <a href="#employment" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 border-b border-gray-50">Employment</a>
                        <button onClick={onLogOnClick} className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 border-b border-gray-50">Log On</button>
                        <a href="#contact" className="block px-3 py-4 text-base font-bold text-red-600 hover:bg-gray-50">Contact Us</a>
                    </div>
                </div>
            )}
        </nav>
    );
};

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000"
                    alt="Modern Warehouse"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl">
                    <div className="inline-flex items-center space-x-2 bg-red-600/10 backdrop-blur-sm border border-red-600/20 px-4 py-2 rounded-full mb-6">
                        <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                        <span className="text-red-500 font-bold text-sm tracking-wide uppercase">Now Hiring Class A CDL Drivers</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                        Your Northwest <span className="text-red-500">Trucking</span> & <span className="text-red-500">Warehouse</span> Solution.
                    </h1>
                    <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
                        Providing dependable supply lines across Washington, Oregon, and Idaho for over 50 years. Affordable, HAZMAT certified, and railroad accessible.
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                        <a href="#services" className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition-all font-bold text-lg flex items-center justify-center shadow-2xl shadow-red-900/20 group">
                            Explore Our Services
                            <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#employment" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-lg hover:bg-white/20 transition-all font-bold text-lg flex items-center justify-center">
                            Apply Now
                        </a>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
                <div className="w-1 h-12 rounded-full bg-gradient-to-b from-red-600 to-transparent opacity-60" />
            </div>
        </section>
    );
};

const Layout = ({ children, onLogOnClick, onDirectoryClick }) => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-gray-900 selection:bg-red-100 selection:text-red-900">
            <Navbar onLogOnClick={onLogOnClick} onDirectoryClick={onDirectoryClick} />
            <main>
                {children}
            </main>
            <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div>
                            <div className="flex items-center space-x-2 mb-6">
                                <Warehouse className="h-6 w-6 text-red-500" />
                                <span className="text-xl font-bold tracking-tight">VWDC</span>
                            </div>
                            <p className="text-gray-400 leading-relaxed">
                                Vancouver Warehouse & Distribution Co.<br />
                                1101 West 11th St<br />
                                Vancouver, WA 98660
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Info</h3>
                            <div className="space-y-4 text-gray-400">
                                <p className="flex items-center"><Phone className="h-4 w-4 mr-3 text-red-500" /> 360.693.1487</p>
                                <p className="flex items-center"><FileText className="h-4 w-4 mr-3 text-red-500" /> 360.693.1443 (Fax)</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h3>
                            <ul className="space-y-3 text-gray-400">
                                <li><a href="#services" className="hover:text-red-500 transition-colors">Our Services</a></li>
                                <li><button onClick={onDirectoryClick} className="hover:text-red-500 transition-colors">Directory</button></li>
                                <li><a href="#data" className="hover:text-red-500 transition-colors">Data Solutions</a></li>
                                <li><a href="#employment" className="hover:text-red-500 transition-colors">Careers</a></li>
                                <li><button onClick={onLogOnClick} className="hover:text-red-500 transition-colors">Log On</button></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                        <p>© {new Date().getFullYear()} Vancouver Warehouse & Distribution Co. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export { Layout, Hero };

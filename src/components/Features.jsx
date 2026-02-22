import React from 'react';
import { Truck, ShieldCheck, Database, Anchor, Wind, Thermometer, Train, Users, Warehouse, Box } from 'lucide-react';

const Services = () => {
    const serviceCategories = [
        {
            title: "Freight Movement",
            icon: <Truck className="h-10 w-10 text-red-600" />,
            description: "Regional supply line across WA, OR, and ID. We provide dependable and affordable transportation solutions with our professional fleet.",
            features: ["Regional Supply Lines", "Affordable Rates", "Dependable Service"]
        },
        {
            title: "Warehousing",
            icon: <Warehouse className="h-10 w-10 text-red-600" />,
            description: "Conveniently located near railroads, shipping terminals, and airport in Vancouver, WA. Prime logistics hub for your storage needs.",
            features: ["HAZMAT Certified", "Dry & Heated Storage", "Commercial Capacity"]
        },
        {
            title: "Logistics Support",
            icon: <Anchor className="h-10 w-10 text-red-600" />,
            description: "Full service logistics including FTL/LTL carriers, cross-dock swaps, and transloads. Total supply chain management.",
            features: ["FTL & LTL Support", "Cross-Dock Swaps", "Transloads"]
        }
    ];

    const highlights = [
        { icon: <ShieldCheck />, text: "HAZMAT Certified" },
        { icon: <Thermometer />, text: "Heated & Dry Storage" },
        { icon: <Train />, text: "Railroad Access" },
        { icon: <Users />, text: "Expert Support" }
    ];

    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Our Services</h2>
                    <p className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Mastering Logistics in the Northwest</p>
                    <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {serviceCategories.map((service, index) => (
                        <div key={index} className="group p-8 bg-slate-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-white p-4 rounded-xl shadow-sm inline-block group-hover:bg-red-50 transition-colors mb-6">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                            <p className="text-gray-600 mb-8 leading-relaxed font-light">
                                {service.description}
                            </p>
                            <ul className="space-y-3">
                                {service.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-center text-sm font-semibold text-gray-700">
                                        <div className="h-1.5 w-1.5 rounded-full bg-red-600 mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((h, i) => (
                        <div key={i} className="flex flex-col items-center justify-center p-6 bg-slate-100 rounded-xl grayscale hover:grayscale-0 transition-all cursor-default group">
                            <div className="text-red-600 mb-4 transform group-hover:scale-110 transition-transform">
                                {React.cloneElement(h.icon, { size: 32 })}
                            </div>
                            <span className="font-bold text-gray-900 uppercase tracking-tighter text-sm">{h.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const DataSection = () => {
    return (
        <section id="data" className="py-24 bg-gray-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
                <Database className="w-full h-full text-red-600" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-red-500 font-bold uppercase tracking-widest text-sm mb-4">Tech Infrastructure</h2>
                        <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">Data Integration for Modern Business</h3>
                        <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light">
                            Our web-based structure gives you live data at your fingertips 24hrs a day. Customizing on-line software to meet your shipping and storage needs is our norm.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="bg-red-600/20 p-2 rounded-lg mr-4 border border-red-600/30">
                                    <span className="text-red-500 font-bold">XML</span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">Standard XML Coupling</h4>
                                    <p className="text-gray-500 text-sm">Seamlessly connect your systems to ours for real-time inventory and shipments.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-blue-600/20 p-2 rounded-lg mr-4 border border-blue-600/30">
                                    <span className="text-blue-500 font-bold">JSON</span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">JSON API Interface</h4>
                                    <p className="text-gray-500 text-sm">Lightweight, modern data exchange for high-performance integrations.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-red-600 to-red-900 rounded-3xl transform rotate-6 scale-90 opacity-20 absolute inset-0 blur-3xl animate-pulse" />
                        <div className="aspect-[4/3] bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl relative overflow-hidden flex flex-col">
                            <div className="bg-gray-700/50 p-4 border-b border-gray-600 flex space-x-2">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                            </div>
                            <div className="p-8 font-mono text-sm overflow-hidden">
                                <div className="text-blue-400">{"{"}</div>
                                <div className="pl-4 text-purple-400">"shipment_id": <span className="text-green-400">"VW-98231"</span>,</div>
                                <div className="pl-4 text-purple-400">"status": <span className="text-green-400">"IN_TRANSIT"</span>,</div>
                                <div className="pl-4 text-purple-400">"origin": <span className="text-green-400">"Vancouver, WA"</span>,</div>
                                <div className="pl-4 text-purple-400">"destination": <span className="text-green-400">"Portland, OR"</span>,</div>
                                <div className="pl-4 text-purple-400">"live_update": <span className="text-yellow-400">true</span></div>
                                <div className="text-blue-400">{"}"}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export { Services, DataSection };

import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
    const contacts = [
        {
            name: "Michelle King",
            role: "Operations & Desk Support",
            email: "michelle@vancouverwarehouse.com",
            ext: "114",
            phone: "360.693.1487"
        },
        {
            name: "Mitch Bower",
            role: "Logistics Manager",
            email: "mitch@vancouverwarehouse.com",
            ext: "104",
            phone: "360.693.1487",
            cell: "360.518.1788"
        }
    ];

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Contact Us</h2>
                        <h3 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">Get in Touch with Our Experts</h3>
                        <p className="text-xl text-gray-500 mb-12 font-light">
                            Whether you're looking for warehousing solutions or regional freight support, our team is ready to help your business move forward.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center space-x-6 p-6 rounded-2xl bg-slate-50 border border-gray-100 group hover:border-red-200 transition-all">
                                <div className="bg-white p-4 rounded-xl shadow-sm text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Our Location</h4>
                                    <p className="text-lg font-bold text-gray-900">1101 West 11th St, Vancouver, WA 98660</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6 p-6 rounded-2xl bg-slate-50 border border-gray-100 group hover:border-red-200 transition-all">
                                <div className="bg-white p-4 rounded-xl shadow-sm text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Business Hours</h4>
                                    <p className="text-lg font-bold text-gray-900">Mon - Fri: 8:00 AM - 5:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {contacts.map((contact, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 flex flex-col items-center text-center">
                                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
                                    <span className="text-2xl font-black text-red-600">{contact.name.split(' ').map(n => n[0]).join('')}</span>
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">{contact.name}</h4>
                                <p className="text-red-600 font-bold text-xs uppercase tracking-widest mb-6">{contact.role}</p>

                                <div className="space-y-4 w-full text-left">
                                    <div className="p-4 bg-slate-50 rounded-xl flex items-start space-x-3">
                                        <Mail className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                                        <div className="min-w-0">
                                            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email</p>
                                            <a href={`mailto:${contact.email}`} className="text-gray-900 font-medium hover:text-red-600 transition-colors break-all whitespace-normal">{contact.email}</a>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-xl flex items-start space-x-3">
                                        <Phone className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Office Phone</p>
                                            <p className="text-gray-900 font-medium">{contact.phone} <span className="text-red-600">Ext: {contact.ext}</span></p>
                                        </div>
                                    </div>
                                    {contact.cell && (
                                        <div className="p-4 bg-slate-50 rounded-xl flex items-start space-x-3">
                                            <Phone className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Cell Phone</p>
                                                <p className="text-gray-900 font-medium">{contact.cell}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

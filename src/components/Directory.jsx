import React from 'react';
import { User, Mail, Phone, Hash, Shield, Users, Briefcase, Settings, ArrowLeft } from 'lucide-react';

const Directory = ({ onBack }) => {
    const employeeCategories = [
        {
            category: "Executive",
            icon: <Shield className="h-6 w-6 text-red-600" />,
            employees: [
                {
                    name: "Charles (Chuck) Bower",
                    title: "President",
                    email: "cgbower@vancouverwarehouse.com",
                    ext: "107",
                    cell: "360.518.1765",
                    others: [
                        { label: "VZW PTT+", value: "360.984.8363" },
                        { label: "Fax", value: "360.418.4240" }
                    ]
                }
            ]
        },
        {
            category: "Administration & Operations",
            icon: <Users className="h-6 w-6 text-red-600" />,
            employees: [
                {
                    name: "Cathy Groves",
                    title: "Rates, Recruiting and Safety",
                    email: "cathy@vancouverwarehouse.com",
                    ext: "101",
                    others: [
                        { label: "VZW PTT+", value: "360.953.9794" },
                        { label: "Fax", value: "360.693.1443" }
                    ]
                },
                {
                    name: "Mitch Bower",
                    title: "Dispatch",
                    email: "mitch@vancouverwarehouse.com",
                    generalEmail: "dispatch@vancouverwarehouse.com",
                    ext: "104",
                    cell: "360.518.1788",
                    others: [
                        { label: "VZW PTT+", value: "360.984.4028" },
                        { label: "Fax", value: "360.418.4240" }
                    ]
                },
                {
                    name: "Charmilee McGuire",
                    title: "Inventory",
                    email: "charm@vancouverwarehouse.com",
                    ext: "102",
                    others: [
                        { label: "Fax", value: "360.693.1443" }
                    ]
                },
                {
                    name: "Michelle King",
                    title: "Billing/Inventory",
                    email: "michelle@vancouverwarehouse.com",
                    ext: "114",
                    others: [
                        { label: "Fax", value: "360.693.1443" }
                    ]
                },
                {
                    name: "Dani Lucas",
                    title: "Accounting/Payroll",
                    email: "dani@vancouverwarehouse.com",
                    ext: "105",
                    cell: "360.798.4280",
                    others: [
                        { label: "VZW PTT+", value: "360.953.4214" },
                        { label: "Fax", value: "360.314.6937" }
                    ]
                }
            ]
        },
        {
            category: "Support & Specialized Roles",
            icon: <Settings className="h-6 w-6 text-red-600" />,
            employees: [
                {
                    name: "Matthew Homola",
                    title: "Information Systems",
                    email: "matt@vancouverwarehouse.com",
                    cell: "360.885.4493"
                },
                {
                    name: "Dennis Niemann",
                    title: "Warehouse Manager",
                    email: "dennis@vancouverwarehouse.com",
                    generalEmail: "warehouse@vancouverwarehouse.com",
                    ext: "103",
                    others: [
                        { label: "VZW PTT+", value: "360.869.9773" },
                        { label: "Fax", value: "360.418.4242" }
                    ]
                },
                {
                    name: "Barry Norman",
                    title: "Warehouse",
                    email: "barry@vancouverwarehouse.com",
                    ext: "111",
                    others: [
                        { label: "VZW PTT+", value: "360.953.7452" }
                    ]
                }
            ]
        },
        {
            category: "Mechanical Operations",
            icon: <Briefcase className="h-6 w-6 text-red-600" />,
            employees: [
                {
                    name: "General Contact",
                    title: "Mechanical Team",
                    email: "vwdcshop@vancouverwarehouse.com",
                    ext: "107",
                    team: ["Ron Faber", "Katie Cooley", "Jose Mares"]
                }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-24 font-sans text-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex items-center justify-between">
                    <div>
                        <button
                            onClick={onBack}
                            className="flex items-center text-gray-500 hover:text-red-600 transition-colors font-bold text-sm uppercase tracking-widest mb-4 group"
                        >
                            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Home
                        </button>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Company <span className="text-red-600">Directory</span></h1>
                    </div>
                </div>

                <div className="space-y-20">
                    {employeeCategories.map((cat, idx) => (
                        <div key={idx} className="animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                            <div className="flex items-center space-x-4 mb-8">
                                <div className="bg-red-600 p-3 rounded-2xl shadow-lg shadow-red-200">
                                    {cat.icon}
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-tight">{cat.category}</h2>
                                <div className="flex-1 h-px bg-slate-200 ml-4"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {cat.employees.map((emp, eIdx) => (
                                    <div key={eIdx} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 transform hover:-translate-y-1">
                                        <div className="mb-6">
                                            <h3 className="text-xl font-bold text-gray-900 mb-1">{emp.name}</h3>
                                            <p className="text-red-600 font-bold text-xs uppercase tracking-widest">{emp.title}</p>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-start space-x-3">
                                                <Mail className="h-5 w-5 text-slate-400 mt-0.5" />
                                                <div className="min-w-0">
                                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Email</p>
                                                    <a href={`mailto:${emp.email}`} className="text-sm font-medium text-gray-900 hover:text-red-600 transition-colors break-all">{emp.email}</a>
                                                    {emp.generalEmail && (
                                                        <p className="text-xs text-slate-500 mt-1">General: {emp.generalEmail}</p>
                                                    )}
                                                </div>
                                            </div>

                                            {emp.ext && (
                                                <div className="flex items-start space-x-3">
                                                    <Hash className="h-5 w-5 text-slate-400 mt-0.5" />
                                                    <div>
                                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Extension</p>
                                                        <p className="text-sm font-bold text-gray-900">{emp.ext}</p>
                                                    </div>
                                                </div>
                                            )}

                                            {emp.cell && (
                                                <div className="flex items-start space-x-3">
                                                    <Phone className="h-5 w-5 text-slate-400 mt-0.5" />
                                                    <div>
                                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Cell Phone</p>
                                                        <p className="text-sm font-bold text-gray-900">{emp.cell}</p>
                                                    </div>
                                                </div>
                                            )}

                                            {emp.others && emp.others.map((other, oIdx) => (
                                                <div key={oIdx} className="flex items-start space-x-3">
                                                    <Phone className="h-5 w-5 text-slate-400 mt-0.5" />
                                                    <div>
                                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{other.label}</p>
                                                        <p className="text-sm font-bold text-gray-900">{other.value}</p>
                                                    </div>
                                                </div>
                                            ))}

                                            {emp.team && (
                                                <div className="pt-4 border-t border-slate-50">
                                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Team Members</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {emp.team.map((t, tIdx) => (
                                                            <span key={tIdx} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-wider">{t}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Directory;

import React from 'react';
import { User, Mail, MapPin, Briefcase, Calendar, CheckCircle2, ChevronRight, ChevronLeft, ShieldAlert, Truck, AlertCircle, Clock } from 'lucide-react';

const Input = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">{label}</label>
        <input {...props} className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-4 focus:ring-0 focus:border-red-600 transition-all shadow-inner placeholder:text-gray-300" />
    </div>
);

const RadioBtn = ({ label, selected, onClick, icon: Icon }) => (
    <button
        onClick={onClick}
        className={`flex items-center justify-between p-4 border-2 rounded-xl transition-all ${selected ? 'border-red-600 bg-red-50 text-red-900 shadow-lg shadow-red-200/50' : 'border-gray-200 bg-white text-gray-600 hover:border-red-200'}`}
    >
        <div className="flex items-center space-x-3">
            {Icon && <Icon className={`h-5 w-5 ${selected ? 'text-red-600' : 'text-gray-400'}`} />}
            <span className="font-bold">{label}</span>
        </div>
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? 'border-red-600' : 'border-gray-200'}`}>
            {selected && <div className="w-2.5 h-2.5 rounded-full bg-red-600" />}
        </div>
    </button>
);

const SectionTitle = ({ title, icon: Icon }) => (
    <div className="flex items-center space-x-3 mb-8 border-b border-slate-100 pb-4">
        <div className="bg-red-600 p-2 rounded-lg text-white">
            <Icon size={20} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
    </div>
);

const EmploymentForm = () => {
    const [step, setStep] = React.useState(1);
    const totalSteps = 6;

    const [formData, setFormData] = React.useState({
        // Basic Info
        appType: 'CDL Driver', firstName: '', middleName: '', lastName: '',
        address: '', address2: '', city: '', state: '', zip: '',
        email: '', telephone: '', cellPhone: '', contactMethod: 'Email',
        dob: '',

        // Quick Quals
        needTraining: 'no', studentGrad: 'no', schoolInfo: '',
        hasCDL: 'no', cdlState: '', cdlClass: '', cdlNumber: '', cdlExp: '',
        workImmediately: 'yes', availableDate: '', hazmat: 'no',
        tanker: false, doubles: false, otherEndorse: '',
        expYears: 'none', dui: 'no', duiWhen: '', felony: 'no', felonyDesc: '',
        suspended: 'no',

        // Violations
        violations1yr: '0', violations3yr: '0', accidents1yr: '0', accidents3yr: '0',

        // Employment History (Placeholder for 3 entries)
        employers: [{ name: '', contactable: 'no', dates: '', phone: '', address: '', trailer: '', states: '' }],

        // Equipment
        trailers: []
    });

    const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleTrailer = (trailer) => {
        setFormData(prev => ({
            ...prev,
            trailers: prev.trailers.includes(trailer)
                ? prev.trailers.filter(t => t !== trailer)
                : [...prev.trailers, trailer]
        }));
    };

    const steps = [
        { title: "Personal", icon: <User size={18} /> },
        { title: "Contact", icon: <MapPin size={18} /> },
        { title: "Quals", icon: <ShieldAlert size={18} /> },
        { title: "History", icon: <Clock size={18} /> },
        { title: "Experience", icon: <Briefcase size={18} /> },
        { title: "Review", icon: <CheckCircle2 size={18} /> }
    ];

    return (
        <section id="employment" className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-slate-100 to-transparent -z-10" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Join Our Team</h2>
                    <p className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Employment Application</p>
                    <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
                        Please fill out this comprehensive application to join Vancouver Warehouse & Distribution Co. as a professional driver or mechanic.
                    </p>
                </div>

                <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[700px]">

                    {/* Sidebar Navigation */}
                    <div className="w-full md:w-64 bg-slate-900 p-8 flex flex-col">
                        <div className="mb-10 flex items-center space-x-3">
                            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold">VW</div>
                            <span className="text-white font-bold uppercase tracking-widest text-xs">Portals</span>
                        </div>

                        <nav className="space-y-2 flex-1">
                            {steps.map((s, i) => (
                                <div key={i} className={`flex items-center space-x-4 p-4 rounded-xl transition-all ${step === i + 1 ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : step > i + 1 ? 'text-green-400' : 'text-slate-400'}`}>
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${step === i + 1 ? 'bg-white/20' : step > i + 1 ? 'bg-green-400/10' : 'bg-slate-800'}`}>
                                        {step > i + 1 ? <CheckCircle2 size={16} /> : s.icon}
                                    </div>
                                    <div className="hidden md:block">
                                        <p className={`text-[10px] uppercase tracking-widest font-bold leading-none mb-1 ${step === i + 1 ? 'text-red-100' : 'text-slate-500'}`}>Step 0{i + 1}</p>
                                        <p className="font-bold text-sm">{s.title}</p>
                                    </div>
                                </div>
                            ))}
                        </nav>

                        <div className="mt-auto pt-8 border-t border-slate-800 hidden md:block">
                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-4">Now Hiring</p>
                            <div className="bg-slate-800 p-4 rounded-xl">
                                <p className="text-white text-xs font-bold mb-1">CDL Class A</p>
                                <p className="text-slate-400 text-[10px]">Regional OR / WA</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Content */}
                    <div className="flex-1 p-8 md:p-14 bg-white">

                        {/* Step 1: Personal */}
                        {step === 1 && (
                            <div className="space-y-8 animate-in slide-in-from-right duration-500">
                                <SectionTitle title="Identity" icon={User} />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Application Type</label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <RadioBtn
                                                label="CDL Driver"
                                                selected={formData.appType === 'CDL Driver'}
                                                onClick={() => updateField('appType', 'CDL Driver')}
                                                icon={Truck}
                                            />
                                            <RadioBtn
                                                label="Diesel Mechanic"
                                                selected={formData.appType === 'Diesel Mechanic'}
                                                onClick={() => updateField('appType', 'Diesel Mechanic')}
                                                icon={AlertCircle}
                                            />
                                        </div>
                                    </div>
                                    <Input label="First Name" value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} placeholder="Enter first name" />
                                    <Input label="Middle Name" value={formData.middleName} onChange={(e) => updateField('middleName', e.target.value)} placeholder="Middle name" />
                                    <Input label="Last Name" value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} placeholder="Enter last name" />
                                    <Input label="Date of Birth" type="date" value={formData.dob} onChange={(e) => updateField('dob', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Contact */}
                        {step === 2 && (
                            <div className="space-y-8 animate-in slide-in-from-right duration-500">
                                <SectionTitle title="Contact & Address" icon={MapPin} />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="col-span-2"><Input label="Street Address" value={formData.address} onChange={(e) => updateField('address', e.target.value)} placeholder="123 Main St" /></div>
                                    <Input label="City" value={formData.city} onChange={(e) => updateField('city', e.target.value)} />
                                    <Input label="State" value={formData.state} onChange={(e) => updateField('state', e.target.value)} />
                                    <Input label="ZIP code" value={formData.zip} onChange={(e) => updateField('zip', e.target.value)} />
                                    <Input label="Email Address" type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} />
                                    <Input label="Office/Desk Phone" value={formData.telephone} onChange={(e) => updateField('telephone', e.target.value)} placeholder="(360) ..." />
                                    <Input label="Cell Phone" value={formData.cellPhone} onChange={(e) => updateField('cellPhone', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Quals */}
                        {step === 3 && (
                            <div className="space-y-8 animate-in slide-in-from-right duration-500 max-h-[600px] overflow-y-auto pr-4 scrollbar-hide">
                                <SectionTitle title="Qualifications" icon={ShieldAlert} />

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Do you have a CDL?</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <RadioBtn label="Yes" selected={formData.hasCDL === 'yes'} onClick={() => updateField('hasCDL', 'yes')} />
                                            <RadioBtn label="No" selected={formData.hasCDL === 'no'} onClick={() => updateField('hasCDL', 'no')} />
                                        </div>
                                    </div>

                                    {formData.hasCDL === 'yes' && (
                                        <div className="grid grid-cols-2 gap-4 p-6 bg-slate-50 rounded-2xl animate-in fade-in zoom-in duration-300">
                                            <Input label="License Number" value={formData.cdlNumber} onChange={(e) => updateField('cdlNumber', e.target.value)} />
                                            <Input label="State issued" value={formData.cdlState} onChange={(e) => updateField('cdlState', e.target.value)} />
                                            <Input label="Expiration" type="date" value={formData.cdlExp} onChange={(e) => updateField('cdlExp', e.target.value)} />
                                        </div>
                                    )}

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Hazmat Endorsement?</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <RadioBtn label="Yes" selected={formData.hazmat === 'yes'} onClick={() => updateField('hazmat', 'yes')} />
                                            <RadioBtn label="No" selected={formData.hazmat === 'no'} onClick={() => updateField('hazmat', 'no')} />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Other Endorsements</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            <button onClick={() => updateField('tanker', !formData.tanker)} className={`p-4 rounded-xl border-2 text-xs font-bold transition-all ${formData.tanker ? 'border-red-600 bg-red-600 text-white' : 'border-slate-100 bg-slate-50 text-slate-500'}`}>TANKER</button>
                                            <button onClick={() => updateField('doubles', !formData.doubles)} className={`p-4 rounded-xl border-2 text-xs font-bold transition-all ${formData.doubles ? 'border-red-600 bg-red-600 text-white' : 'border-slate-100 bg-slate-50 text-slate-500'}`}>DOUBLES</button>
                                            <button onClick={() => updateField('triples', !formData.triples)} className={`p-4 rounded-xl border-2 text-xs font-bold transition-all ${formData.triples ? 'border-red-600 bg-red-600 text-white' : 'border-slate-100 bg-slate-50 text-slate-500'}`}>TRIPLES</button>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Have you ever had a DUI?</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <RadioBtn label="Yes" selected={formData.dui === 'yes'} onClick={() => updateField('dui', 'yes')} />
                                            <RadioBtn label="No" selected={formData.dui === 'no'} onClick={() => updateField('dui', 'no')} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Violations */}
                        {step === 4 && (
                            <div className="space-y-8 animate-in slide-in-from-right duration-500">
                                <SectionTitle title="Historical Record" icon={Clock} />
                                <p className="text-sm text-slate-500 italic mb-6">Enter the number of occurrences for each category below.</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <h4 className="text-slate-400 font-bold text-[10px] uppercase tracking-widest border-b border-slate-100 pb-2">Moving Violations</h4>
                                        <Input label="Past 1 Year" type="number" value={formData.violations1yr} onChange={(e) => updateField('violations1yr', e.target.value)} />
                                        <Input label="Past 3 Years" type="number" value={formData.violations3yr} onChange={(e) => updateField('violations3yr', e.target.value)} />
                                    </div>
                                    <div className="space-y-6">
                                        <h4 className="text-slate-400 font-bold text-[10px] uppercase tracking-widest border-b border-slate-100 pb-2">Accidents</h4>
                                        <Input label="Past 1 Year" type="number" value={formData.accidents1yr} onChange={(e) => updateField('accidents1yr', e.target.value)} />
                                        <Input label="Past 3 Years" type="number" value={formData.accidents3yr} onChange={(e) => updateField('accidents3yr', e.target.value)} />
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Has your license ever been suspended?</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <RadioBtn label="Yes" selected={formData.suspended === 'yes'} onClick={() => updateField('suspended', 'yes')} />
                                        <RadioBtn label="No" selected={formData.suspended === 'no'} onClick={() => updateField('suspended', 'no')} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 5: Equipment */}
                        {step === 5 && (
                            <div className="space-y-8 animate-in slide-in-from-right duration-500">
                                <SectionTitle title="Equipment & Trailer" icon={Truck} />
                                <p className="text-sm text-slate-500 mb-8">Select all trailer types you have documented experience with.</p>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {['Auto Hauling', 'Drop Deck', 'Flatbed', 'Specialized', 'Doubles', 'Triples', 'Dry Van', 'HHG', 'Reefer', 'Tanker'].map((t) => (
                                        <button
                                            key={t}
                                            onClick={() => toggleTrailer(t)}
                                            className={`p-4 rounded-2xl border-2 font-bold text-xs transition-all ${formData.trailers.includes(t) ? 'border-red-600 bg-red-600 text-white shadow-lg shadow-red-200' : 'border-slate-200 bg-white text-slate-600 hover:border-red-200'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>

                                <div className="mt-12">
                                    <SectionTitle title="Employment History" icon={Briefcase} />
                                    <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 border-dashed text-center">
                                        <p className="text-slate-500 text-sm italic">You can add multiple work history entries in the final review step. We require at least three previous employers where applicable.</p>
                                        <button className="mt-4 bg-white border border-slate-200 px-6 py-2 rounded-xl text-xs font-bold text-slate-900 hover:bg-slate-100 transition-all">+ Add Employer</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 6: Review */}
                        {step === 6 && (
                            <div className="space-y-8 animate-in slide-in-from-right duration-500">
                                <SectionTitle title="Ready to Submit" icon={CheckCircle2} />
                                <div className="bg-slate-900 p-8 rounded-[2rem] text-white">
                                    <div className="flex items-center space-x-4 mb-6">
                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                            <CheckCircle2 size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold">Review Complete</h4>
                                            <p className="text-slate-400 text-sm">All information has been captured securely.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-6 border-t border-slate-800">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Application:</span>
                                            <span className="font-bold">{formData.appType}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Name:</span>
                                            <span className="font-bold">{formData.firstName} {formData.lastName}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">CDL Status:</span>
                                            <span className="font-bold text-red-500 uppercase">{formData.hasCDL}</span>
                                        </div>
                                    </div>

                                    <button className="w-full mt-10 bg-red-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-red-900/40">
                                        Certify and Submit Application
                                    </button>
                                </div>

                                <p className="text-[10px] text-slate-400 text-center px-12 italic leading-relaxed">
                                    By submitting, I certify that my answers are true and complete. If this application leads to employment, I understand that false or misleading information may result in my release.
                                </p>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="mt-16 flex justify-between items-center">
                            <button
                                onClick={prevStep}
                                className={`flex items-center space-x-2 font-bold text-sm ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-slate-400 hover:text-slate-900 transition-colors'}`}
                            >
                                <ChevronLeft size={18} />
                                <span>Back</span>
                            </button>

                            <div className="hidden sm:flex space-x-2">
                                {steps.map((_, i) => (
                                    <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step === i + 1 ? 'w-8 bg-red-600' : 'w-2 bg-slate-200'}`} />
                                ))}
                            </div>

                            {step < totalSteps && (
                                <button
                                    onClick={nextStep}
                                    className="bg-red-600 text-white px-8 py-4 rounded-2xl hover:bg-red-700 transition-all font-bold flex items-center space-x-2 shadow-xl shadow-red-200 group"
                                >
                                    <span>Continue</span>
                                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmploymentForm;

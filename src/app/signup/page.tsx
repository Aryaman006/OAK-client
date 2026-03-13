'use client';

import { useState } from 'react';
import { UserPlus, ArrowRight, ShieldCheck } from 'lucide-react';

export default function SignupPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Join TravelHealth</h1>
        <p className="mt-4 text-lg text-slate-600">Get protected today with our comprehensive health plans.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex border-b border-slate-100">
          <div className={`flex-1 py-4 text-center text-sm font-bold ${step === 1 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>1. Personal Details</div>
          <div className={`flex-1 py-4 text-center text-sm font-bold ${step === 2 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>2. Family Members</div>
          <div className={`flex-1 py-4 text-center text-sm font-bold ${step === 3 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>3. Choose Plan</div>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <input type="text" placeholder="Enter your name" className="w-full rounded-lg border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <input type="email" placeholder="you@example.com" className="w-full rounded-lg border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                <input type="tel" placeholder="+91 99999 99999" className="w-full rounded-lg border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <button 
                onClick={() => setStep(2)}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center group"
              >
                Continue to Family
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900">Self (You)</p>
                  <p className="text-sm text-slate-500">Primary Member</p>
                </div>
                <ShieldCheck className="h-6 w-6 text-green-500" />
              </div>
              <button className="w-full border-2 border-dashed border-slate-200 p-4 rounded-xl text-slate-500 font-medium hover:border-blue-400 hover:text-blue-600 transition-all">
                + Add Family Member
              </button>
              <div className="flex space-x-4 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 border border-slate-200 py-4 rounded-xl font-bold hover:bg-slate-50">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700">Continue to Plans</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
               <div className="py-8">
                 <h3 className="text-2xl font-bold text-slate-900">Choose Your Protection</h3>
                 <p className="text-slate-500">Select a plan duration to activate your subscription.</p>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div className="border-2 border-slate-100 p-6 rounded-2xl hover:border-blue-500 transition-all cursor-pointer group">
                   <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Starter</p>
                   <p className="text-3xl font-black text-slate-900 mt-2">15 Days</p>
                   <p className="text-slate-500 mt-1">Short trip cover</p>
                 </div>
                 <div className="border-2 border-blue-500 bg-blue-50/50 p-6 rounded-2xl cursor-pointer relative overflow-hidden">
                   <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
                   <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">Premium</p>
                   <p className="text-3xl font-black text-slate-900 mt-2">30 Days</p>
                   <p className="text-slate-500 mt-1">Full month cover</p>
                 </div>
               </div>
               <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg">
                 Activate My Plan
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

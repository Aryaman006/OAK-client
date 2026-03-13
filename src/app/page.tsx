'use client';

import { 
  ArrowRight, 
  Shield, 
  HeartPulse, 
  Clock, 
  CheckCircle2 
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="lg:w-2/3">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Shield className="h-4 w-4" />
              <span>Comprehensive Health Protection</span>
            </div>
            <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-tight">
              Focus on your journey, <br />
              <span className="text-blue-600">we'll handle your health.</span>
            </h1>
            <p className="mt-6 text-xl text-slate-600 leading-relaxed max-w-xl">
              Get unlimited OPD consultations, pharmacy discounts, and diagnostics with TravelHealth + OPDSure integration.
            </p>
            <div className="mt-10 flex items-center space-x-4">
              <a href="/signup" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center group">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/subscription" className="border border-slate-200 text-slate-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                View My Plan
              </a>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-0 rounded-l-[100px]"></div>
      </div>

      {/* Features */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                <HeartPulse className="h-7 w-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Unlimited OPD</h3>
              <p className="text-slate-600">Consult with top-tier specialists anytime, anywhere without paying extra.</p>
            </div>
            <div className="space-y-4">
              <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                <Clock className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">24/7 Support</h3>
              <p className="text-slate-600">Our dedicated medical team is available around the clock for your emergencies.</p>
            </div>
            <div className="space-y-4">
              <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                <CheckCircle2 className="h-7 w-7 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Easy Claims</h3>
              <p className="text-slate-600">Submit pharmacy and diagnostic bills directly through the app for instant reimbursement.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

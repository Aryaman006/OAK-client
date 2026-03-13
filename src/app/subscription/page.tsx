'use client';

import { 
  ShieldCheck, 
  Calendar, 
  Users, 
  RefreshCw,
  Clock,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export default function SubscriptionPage() {
  const [externalUserId, setExternalUserId] = useState<string | null>(null);

  useEffect(() => {
    // Retrieve external_user_id from localStorage (set during activation/signup)
    const storedId = localStorage.getItem('external_user_id');
    setExternalUserId(storedId);
  }, []);

  const { data, isLoading, error } = useQuery({
    queryKey: ['user-details', externalUserId],
    enabled: !!externalUserId,
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/integration/user/details?external_user_id=${externalUserId}`,
        { headers: { 'x-api-key': 'TRAVELHEALTH_SECURE_KEY' } }
      );
      if (!res.ok) throw new Error('Failed to fetch subscription');
      const json = await res.json();
      return json.data;
    }
  });

  if (!externalUserId) {
    return (
      <div className="max-w-5xl mx-auto py-12 px-6">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 flex items-start space-x-4">
          <AlertCircle className="h-6 w-6 text-amber-500 mt-0.5 flex-shrink-0" />
          <div>
            <h2 className="font-bold text-amber-900 text-lg">No Active Session</h2>
            <p className="text-amber-700 mt-1">No user ID found. Please activate a member via the integration first.</p>
            <p className="text-xs text-amber-600 mt-2 font-mono">Tip: Set <code>external_user_id</code> in localStorage to your activated user&apos;s ID.</p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-5xl mx-auto py-12 px-6">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-red-700">
          User not found in the integration layer. Please activate this user first.
        </div>
      </div>
    );
  }

  const { subscription, members } = data;
  const isActive = subscription.status === 'active';
  const startDate = new Date(subscription.start_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const endDate = new Date(subscription.end_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Your Subscription</h1>
        <p className="text-slate-500 mt-2">Manage your active protection plan and family members.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm relative overflow-hidden">
            {isActive && <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 font-bold text-xs rounded-bl-xl">ACTIVE</div>}
            {!isActive && <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 font-bold text-xs rounded-bl-xl">EXPIRED</div>}
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{subscription.plan_name}</h3>
                <p className="text-sm text-slate-500">ID: {String(subscription.plan_id).slice(-8).toUpperCase()}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-slate-50 pt-6">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-slate-400" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Start Date</p>
                  <p className="font-semibold text-slate-900">{startDate}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-slate-400" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Expiry Date</p>
                  <p className="font-semibold text-slate-900">{endDate}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-slate-400" />
                <h3 className="font-bold text-slate-900">Covered Members</h3>
              </div>
              <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded text-slate-600">{members.length} Total</span>
            </div>
            <div className="divide-y divide-slate-50">
              {members.map((member: any) => (
                <div key={member.id} className="p-6 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{member.name}</p>
                    <p className="text-sm text-slate-500 italic text-[10px]">{member.relation}</p>
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">COVERED</span>
                </div>
              ))}
              {members.length === 0 && (
                <div className="p-6 text-center text-slate-400 text-sm">No covered members found.</div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold transition-all">
                <RefreshCw className="h-4 w-4" />
                <span>Renew Plan</span>
              </button>
              <a href="/submit-claim" className="w-full flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold transition-all border border-white/10 text-white">
                Submit a Claim
              </a>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <h4 className="font-bold text-blue-900 text-sm mb-2">Need Help?</h4>
            <p className="text-xs text-blue-700 leading-relaxed">Our support team is available 24/7 for any subscription or claim related issues.</p>
            <button className="mt-4 text-xs font-black text-blue-600 uppercase tracking-widest hover:underline">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
}

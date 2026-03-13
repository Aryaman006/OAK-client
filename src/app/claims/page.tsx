'use client';

import { 
  CreditCard, 
  Plus, 
  Search, 
  ChevronRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

// Maps claim status values from backend to display-friendly labels
function getStatusLabel(status: string) {
  if (status === 'approved' || status === 'paid') return 'PAID';
  if (status === 'rejected') return 'REJECTED';
  return 'PROCESSING';
}

function getStatusColors(label: string) {
  if (label === 'PAID') return 'bg-green-100 text-green-700';
  if (label === 'REJECTED') return 'bg-red-100 text-red-700';
  return 'bg-orange-100 text-orange-700';
}

export default function ClaimsPage() {
  const [externalUserId, setExternalUserId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const storedId = localStorage.getItem('external_user_id');
    // eslint-disable-next-line
    setExternalUserId(storedId);
  }, []);

  const { data: claims, isLoading, error } = useQuery({
    queryKey: ['user-claims', externalUserId],
    enabled: !!externalUserId,
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/integration/user/claims?external_user_id=${externalUserId}`,
        { headers: { 'x-api-key': 'TRAVELHEALTH_SECURE_KEY' } }
      );
      if (!res.ok) throw new Error('Failed to fetch claims');
      const json = await res.json();
      return json.data || [];
    }
  });

  if (!externalUserId) {
    return (
      <div className="max-w-5xl mx-auto py-12 px-6">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 flex items-start space-x-4">
          <AlertCircle className="h-6 w-6 text-amber-500 mt-0.5 flex-shrink-0" />
          <div>
            <h2 className="font-bold text-amber-900 text-lg">No Active Session</h2>
            <p className="text-amber-700 mt-1">Please set your <code className="bg-amber-100 px-1 rounded">external_user_id</code> in localStorage first.</p>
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

  const displayClaims = (claims || []).filter((c: Record<string, unknown> & { id: string; type: string; status: string }) => {
    const matchesSearch = !searchQuery || 
      c.id?.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.type?.toLowerCase().includes(searchQuery.toLowerCase());
    const label = getStatusLabel(c.status);
    const matchesStatus = statusFilter === 'All' || label.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Claims History</h1>
          <p className="text-slate-500 mt-2">Track your reimbursement status and submit new requests.</p>
        </div>
        <a href="/submit-claim" className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg">
          <Plus className="mr-2 h-5 w-5" />
          New Claim
        </a>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by ID or type..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-lg border border-slate-200 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          <select 
            className="bg-white rounded-lg border border-slate-200 px-4 py-2 text-sm"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>Paid</option>
            <option>Processing</option>
            <option>Rejected</option>
          </select>
        </div>

        <div className="divide-y divide-slate-100">
          {error && (
            <div className="p-8 text-center text-red-500">Error fetching claims. Please try again.</div>
          )}
          {!error && displayClaims.length === 0 && (
            <div className="p-12 text-center">
              <CreditCard className="h-12 w-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-500 font-medium">No claims found</p>
              <p className="text-sm text-slate-400 mt-1">Submit your first claim to see it here.</p>
            </div>
          )}
          {displayClaims.map((claim: Record<string, unknown> & { id: string; status: string; type: string; date: string; amount: number }) => {
            const statusLabel = getStatusLabel(claim.status);
            const statusColors = getStatusColors(statusLabel);
            return (
              <div key={claim.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group">
                <div className="flex items-center space-x-4">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                    statusLabel === 'PAID' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    <CreditCard className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900">{claim.type || 'Claim'}</span>
                      <span className="text-xs text-slate-400 font-mono">{claim.id}</span>
                    </div>
                    <p className="text-sm text-slate-500">
                      {claim.date ? new Date(claim.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'} 
                      {claim.amount && ` • ₹${claim.amount}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black tracking-widest ${statusColors}`}>
                      {statusLabel === 'PAID' ? <CheckCircle2 className="mr-1.5 h-3 w-3" /> : <Clock className="mr-1.5 h-3 w-3" />}
                      {statusLabel}
                    </span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-center space-x-4">
        <AlertCircle className="h-6 w-6 text-slate-400" />
        <p className="text-sm text-slate-600 leading-relaxed">
          Reimbursements are usually processed within <span className="font-bold text-slate-900">2-3 business days</span>. Please ensure all uploaded documents are clear and legible.
        </p>
      </div>
    </div>
  );
}

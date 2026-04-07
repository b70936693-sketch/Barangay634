"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Employer {
  id: string;
  full_name: string;
  business_type: string;
  status: 'pending' | 'verified' | 'rejected';
  count_jobs: number;
  count_applications: number;
  created_at: string;
  email: string;
}

export default function EmployersPage() {
  const [employers, setEmployers] = useState<Employer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Static demo data - backend ready when Supabase configured
    const demoData = [
      {
        id: '1',
        full_name: 'Juan Dela Cruz Store',
        business_type: 'Sari-sari Store',
        status: 'pending',
        count_jobs: 2,
        count_applications: 5,
        created_at: '2025-01-15T10:30:00Z',
        email: 'juan@delacruz.ph'
      },
      {
        id: '2',
        full_name: 'Maria Construction',
        business_type: 'Construction',
        status: 'verified',
        count_jobs: 8,
        count_applications: 23,
        created_at: '2025-01-10T14:20:00Z',
        email: 'maria@construction.ph'
      }
    ];
    setEmployers(demoData);
    setLoading(false);
  }, []);

  const handleVerify = (id: string) => {
    // Backend ready
    alert(`Verified employer ${id}`);
  };

  const handleReject = (id: string) => {
    // Backend ready
    alert(`Rejected employer ${id}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Employers Directory</h2>
          <p className="text-sm text-gray-500">
            {employers.length} verified employers | {employers.reduce((sum, e) => sum + (e.count_applications || 0), 0)} total applications
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
            Verify Selected
          </button>
          <Link href="/admin/invite-employer">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
              Invite Employer
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 -translate-y-1/2" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" placeholder="Search employers..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Verified</option>
              <option>Pending Review</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Employer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Business Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Jobs Posted</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Applications</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {employers.map((employer) => (
                <tr key={employer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-7 0H3m2 0h5M9 7h1m-1 4h1m1 6h1m1-6-1-4m0 0l-1 4m0 0l1 4m0-4l1-4"/>
                        </svg>
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{employer.full_name}</div>
                        <div className="text-sm text-gray-500">{employer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                      {employer.business_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      employer.status === 'verified' ? 'bg-green-100 text-green-700' 
                      : employer.status === 'pending' ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                    }`}>
                      {employer.status.toUpperCase().replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-900">{employer.count_jobs || 0}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                      {employer.count_applications || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(employer.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/employer/${employer.id}`}>
                        <button className="text-blue-600 hover:text-blue-900 text-xs font-semibold px-3 py-1 rounded hover:bg-blue-50">
                          View Profile
                        </button>
                      </Link>
                      {employer.status === 'pending' ? (
                        <div className="flex gap-1">
                          <button className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-sm" onClick={async () => {
                            await supabase
                              .from('profiles')
                              .update({ status: 'verified' })
                              .eq('id', employer.id);
                            window.location.reload();
                          }}>
                            Verify
                          </button>
                          <button className="bg-gray-600 hover:bg-gray-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-sm" onClick={async () => {
                            await supabase
                              .from('profiles')
                              .update({ status: 'rejected' })
                              .eq('id', employer.id);
                            window.location.reload();
                          }}>
                            Reject
                          </button>
                        </div>
                      ) : (
                        <button className="text-gray-500 hover:text-gray-700 text-xs px-3 py-1 rounded hover:bg-gray-100">
                          Re-verify
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {employers.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center">
                    <div className="text-gray-500 space-y-2">
                      <svg className="w-12 h-12 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                      </svg>
                      <h3 className="text-lg font-semibold text-gray-900">No employers found</h3>
                      <p className="text-sm">Get started by inviting employers to post jobs.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


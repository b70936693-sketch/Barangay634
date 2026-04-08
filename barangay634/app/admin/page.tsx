"use client";

import Link from 'next/link';

export default function AdminIndexPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-gray-900">Welcome to Admin Panel</h1>
        <p className="text-gray-600 mt-2">Use the sidebar to navigate to different sections</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/admin/dashboard" className="group bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Dashboard</h3>
          <p className="text-gray-600">Overview stats and recent activity</p>
        </Link>

        <Link href="/admin/verifications" className="group bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Verifications</h3>
          <p className="text-gray-600">Review applicant & employer documents</p>
        </Link>

        <Link href="/admin/employers" className="group bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-7 0H3m2 0h5M9 7h1m-1 4h1m1 6h1m1-6-1-4m0 0l-1 4m0 0l1 4m0-4l1-4"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Employers</h3>
          <p className="text-gray-600">Manage business accounts & jobs</p>
        </Link>

        <Link href="/admin/applicants" className="group bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Applicants</h3>
          <p className="text-gray-600">Resident job applications tracking</p>
        </Link>

        <Link href="/admin/reports" className="group bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Reports</h3>
          <p className="text-gray-600">Community reports & investigations</p>
        </Link>

        <Link href="/admin/safety-security" className="group bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Safety & Security</h3>
          <p className="text-gray-600">Live alerts and security monitoring</p>
        </Link>
      </div>
    </div>
  );
}


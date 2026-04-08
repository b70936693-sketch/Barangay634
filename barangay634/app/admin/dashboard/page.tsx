"use client";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Pending Verifications</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">12</p>
            </div>
            <div className="p-3 rounded-2xl bg-orange-100">
              <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-500">3 new today</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Active Jobs</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">47</p>
            </div>
            <div className="p-3 rounded-2xl bg-green-100">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-500">+5 this week</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Security Alerts</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">3</p>
            </div>
            <div className="p-3 rounded-2xl bg-red-100">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-500">2 high priority</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Verification Rate</h3>
          <div className="w-full h-48 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">92%</div>
              <p className="text-sm text-gray-500 mt-1">This month</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Applications This Week</h3>
          <div className="w-full h-48 bg-gradient-to-r from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">45</div>
              <p className="text-sm text-gray-500 mt-1">+12% vs last week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Verifications */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
            <div className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer">View All</div>
          </div>
          <div className="space-y-3">
            {[
              { desc: "New Employer Registration", time: "5 min ago" },
              { desc: "Job Application Submitted", time: "12 min ago" },
              { desc: "Document Verification", time: "25 min ago" },
              { desc: "Report Filed", time: "1 hour ago" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.desc}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-gray-800">Pending Verifications</h3>
            <div className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer">View All</div>
          </div>
          <div className="space-y-3">
            {[
              { name: "Carmen Villanueva", role: "Applicant" },
              { name: "7-Eleven Brgy 634", role: "Employer" },
              { name: "Roberto Mendoza", role: "Applicant" },
            ].map((user, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-600">{user.role}</p>
                </div>
                <button className="text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded transition-colors">
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";

export default function ApplicantsPage() {
  const applicants = [
    {
      id: "#A8472",
      name: "Maria Santos",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 3,
      verified: true,
      zone: "Zone 64",
      jobsApplied: ["Store Cashier", "Delivery Rider"],
      lastActivity: "2026-04-07 11:30",
    },
    {
      id: "#A8471",
      name: "Roberto Mendoza",
      status: "Pending Verification",
      statusColor: "bg-yellow-100 text-yellow-700",
      applications: 1,
      verified: false,
      zone: "Zone 64",
      jobsApplied: ["Delivery Rider"],
      lastActivity: "2026-04-06 16:45",
    },
    {
      id: "#A8470",
      name: "Carmen Villanueva",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 5,
      verified: true,
      zone: "Zone 64",
      jobsApplied: ["Store Cashier", "Stock Clerk"],
      lastActivity: "2026-04-07 09:15",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Applicant Management</h2>
          <p className="text-sm text-gray-500">{applicants.length} residents | {applicants.filter(a => a.status === 'Active').length} active</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
            Send Bulk Notification
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
            Verify Selected
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="relative flex-1 max-w-sm">
              <svg className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 -translate-y-1/2" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" placeholder="Search applicants..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending Verification</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Zones</option>
              <option>Zone 64</option>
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
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Applicant</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Applications</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Verified</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Zone</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Jobs Applied</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Last Activity</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applicants.map((applicant) => (
                <tr key={applicant.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-sm">{applicant.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{applicant.name}</div>
                        <div className="text-xs text-gray-500 font-mono">{applicant.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${applicant.statusColor}`}>
                      {applicant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                      {applicant.applications}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${applicant.verified ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {applicant.verified ? 'Verified' : 'Unverified'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {applicant.zone}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap text-sm font-semibold text-gray-900">
                    {applicant.jobsApplied.length}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                    {applicant.lastActivity}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      <button className="text-blue-600 hover:text-blue-900 text-xs font-semibold px-3 py-1 rounded hover:bg-blue-50">
                        View Profile
                      </button>
                      {!applicant.verified && (
                        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-sm">
                          Verify
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


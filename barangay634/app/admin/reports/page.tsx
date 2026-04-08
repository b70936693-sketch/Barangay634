"use client";

export default function ReportsPage() {
  const reports = [
    {
      id: "#8472",
      type: "Inappropriate Content",
      reportedBy: "Maria Santos",
      against: "John Doe",
      date: "2026-04-07 10:32",
      status: "Pending Review",
      statusColor: "bg-yellow-100 text-yellow-700",
      priority: "High",
    },
    {
      id: "#8471",
      type: "Suspicious Activity",
      reportedBy: "Roberto Mendoza",
      against: "JobBites Employer",
      date: "2026-04-07 09:15",
      status: "Investigating",
      statusColor: "bg-blue-100 text-blue-700",
      priority: "Medium",
    },
    {
      id: "#8470",
      type: "Harassment",
      reportedBy: "Carmen Villanueva", 
      against: "Anonymous",
      date: "2026-04-06 16:45",
      status: "Resolved",
      statusColor: "bg-green-100 text-green-700",
      priority: "High",
    },
  ];

  const stats = {
    pending: 5,
    investigating: 3,
    resolved: 22,
    thisWeek: 8,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Reports & Investigations</h2>
          <p className="text-sm text-gray-500">Manage community reports | {stats.pending + stats.investigating} active | {stats.resolved} resolved</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Bulk Resolve
          </button>
          <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold">
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-sm text-gray-500 mt-1">Pending Review</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-3xl font-bold text-blue-600">{stats.investigating}</p>
          <p className="text-sm text-gray-500 mt-1">Investigating</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
          <p className="text-sm text-gray-500 mt-1">Resolved</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-3xl font-bold text-orange-600">{stats.thisWeek}</p>
          <p className="text-sm text-gray-500 mt-1">This Week</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 -translate-y-1/2" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" placeholder="Search reports..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Pending Review</option>
              <option>Investigating</option>
              <option>Resolved</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Types</option>
              <option>Inappropriate Content</option>
              <option>Harassment</option>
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
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Reported By</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Against</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono font-semibold text-sm text-gray-900">{report.id}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 text-sm">{report.reportedBy}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 text-sm">{report.against}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-900">{report.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${report.statusColor}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-bold">
                      {report.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      <button className="text-blue-600 hover:text-blue-900 text-xs font-semibold px-3 py-1 rounded hover:bg-blue-50">
                        View Details
                      </button>
                      {report.status === 'Pending Review' ? (
                        <button className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-sm transition-colors">
                          Resolve
                        </button>
                      ) : (
                        <span className="text-xs text-gray-500">Complete</span>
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


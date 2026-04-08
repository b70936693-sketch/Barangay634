"use client";

export default function AuditLogsPage() {
  const logs = [
    {
      id: 1,
      timestamp: "2026-04-07 14:32:15",
      user: "Admin Secretary",
      action: "LOGIN_SUCCESS",
      ip: "192.168.1.45",
      status: "success",
      statusColor: "bg-green-100 text-green-700",
      details: "Admin login from Manila",
    },
    {
      id: 2,
      timestamp: "2026-04-07 14:28:42",
      user: "Maria Santos",
      action: "JOB_APPLIED",
      ip: "192.168.1.67",
      status: "success",
      statusColor: "bg-green-100 text-green-700",
      details: "Applied to Store Cashier at JobBites",
    },
    {
      id: 3,
      timestamp: "2026-04-07 14:15:23",
      user: "John Dela Cruz",
      action: "DOCUMENT_UPLOADED",
      ip: "192.168.1.89",
      status: "success",
      statusColor: "bg-green-100 text-green-700",
      details: "Residency certificate uploaded",
    },
    {
      id: 4,
      timestamp: "2026-04-07 14:10:08",
      user: "Roberto Mendoza",
      action: "LOGIN_FAILED",
      ip: "192.168.1.12",
      status: "failed",
      statusColor: "bg-red-100 text-red-700",
      details: "Invalid credentials (3rd attempt)",
    },
    {
      id: 5,
      timestamp: "2026-04-07 13:45:33",
      user: "7-Eleven Brgy 634",
      action: "JOB_POSTED",
      ip: "192.168.1.34",
      status: "success",
      statusColor: "bg-green-100 text-green-700",
      details: "Delivery Rider position created",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Audit Logs</h2>
          <p className="text-sm text-gray-500">System activity log | Last 24h: {logs.length} events</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
            Download Log
          </button>
          <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold">
            Filters
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Filters */}
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2">
              <input type="date" className="text-sm focus:ring-1 focus:ring-blue-500"/>
              <span className="text-xs text-gray-500">to</span>
              <input type="date" className="text-sm focus:ring-1 focus:ring-blue-500"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Users</option>
              <option>Admin Secretary</option>
              <option>JobBites</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Actions</option>
              <option>LOGIN_SUCCESS</option>
              <option>JOB_APPLIED</option>
            </select>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-semibold shadow-sm">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Log Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-32">Time</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">IP Address</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Details</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{log.user}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wide">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${log.statusColor}`}>
                      {log.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-sm bg-gray-100 px-3 py-1 rounded-full">{log.ip}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{log.details}</div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm">
                    <button className={`text-xs font-semibold px-3 py-1 rounded ${log.status === 'failed' ? 'bg-red-100 text-red-800 hover:bg-red-200' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}>
                      {log.status === 'failed' ? 'Review' : 'Details'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-between items-center text-xs text-gray-500">
        <span>Showing 1 to {logs.length} of {logs.length} recent logs</span>
        <div className="flex gap-1">
          <button className="bg-white border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-50">Previous</button>
          <button className="bg-blue-600 text-white border border-blue-600 px-3 py-1.5 rounded font-semibold shadow-sm">1</button>
          <button className="bg-white border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-50">Next</button>
        </div>
      </div>
    </div>
  );
}


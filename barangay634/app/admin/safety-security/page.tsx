"use client";

export default function SafetySecurityPage() {
  const alerts = [
    {
      id: 1,
      type: "Suspicious Activity",
      description: "Multiple failed login attempts from IP 192.168.1.45",
      severity: "High",
      timestamp: "2 min ago",
      status: "Active",
      statusColor: "bg-red-100 text-red-700",
    },
    {
      id: 2,
      type: "Fake Documents",
      description: "AI-generated ID detected in verification #8472",
      severity: "High",
      timestamp: "15 min ago",
      status: "Active",
      statusColor: "bg-red-100 text-red-700",
    },
    {
      id: 3,
      type: "Spam Detection",
      description: "Bulk job applications from disposable emails",
      severity: "Medium",
      timestamp: "1 hour ago",
      status: "Investigating",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
    {
      id: 4,
      type: "Harassment Report",
      description: "User flagged inappropriate messaging pattern",
      severity: "Medium",
      timestamp: "3 hours ago",
      status: "Dismissed",
      statusColor: "bg-gray-100 text-gray-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Safety & Security</h2>
          <p className="text-sm text-gray-500">
            Live alerts | {alerts.filter(a => a.status === 'Active').length} active | {alerts.filter(a => a.status === 'Investigating').length} investigating
          </p>
        </div>
        <button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
          Emergency Lockdown
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border-2 border-red-100 p-6">
          <h3 className="text-lg font-bold text-red-900 mb-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            Active Alerts ({alerts.filter(a => a.status === 'Active').length})
          </h3>
          <div className="space-y-3">
            {alerts.filter(a => a.status === 'Active').map((alert) => (
              <div key={alert.id} className="bg-white border-l-4 border-red-400 pl-4 pr-4 py-4 rounded-r-xl shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-red-900 text-sm">{alert.type}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${alert.statusColor}`}>
                    {alert.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>Severity: <span className={`font-semibold ${alert.severity === 'High' ? 'text-red-700' : 'text-yellow-700'}`}>{alert.severity}</span></span>
                  <span>{alert.timestamp}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-lg text-xs font-semibold shadow-sm">
                    Investigate
                  </button>
                  <button className="border border-gray-300 hover:bg-gray-50 px-4 py-1.5 rounded-lg text-xs font-semibold">
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Security History</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {alerts.slice().reverse().map((alert) => (
              <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${alert.status === 'Active' ? 'border-red-400 bg-red-50' : alert.status === 'Investigating' ? 'border-yellow-400 bg-yellow-50' : 'border-green-400 bg-green-50'}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-800 capitalize">{alert.type}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${alert.statusColor}`}>{alert.status}</span>
                </div>
                <p className="text-xs text-gray-600 mb-1">{alert.description}</p>
                <div className="text-xs text-gray-500">
                  {alert.timestamp} • {alert.severity}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
          <p className="text-2xl font-bold text-gray-900">4</p>
          <p className="text-sm text-gray-500 mt-1">Total Alerts Today</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
          <p className="text-2xl font-bold text-red-600">2</p>
          <p className="text-sm text-gray-500 mt-1">High Priority</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
          <p className="text-2xl font-bold text-yellow-600">1</p>
          <p className="text-sm text-gray-500 mt-1">Investigating</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
          <p className="text-2xl font-bold text-green-600">1</p>
          <p className="text-sm text-gray-500 mt-1">Resolved Today</p>
        </div>
      </div>
    </div>
  );
}


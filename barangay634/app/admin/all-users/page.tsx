"use client";

export default function AllUsersPage() {
  const users = [
    {
      id: "#U001",
      name: "Admin Secretary",
      role: "Admin",
      roleColor: "bg-purple-100 text-purple-800",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      zone: "Zone 64",
      registered: "2026-01-15",
      lastSeen: "Now",
    },
    {
      id: "#U002",
      name: "Maria Santos",
      role: "Applicant", 
      roleColor: "bg-blue-100 text-blue-800",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      zone: "Zone 64",
      registered: "2026-03-10",
      lastSeen: "2 hours ago",
    },
    {
      id: "#U003",
      name: "7-Eleven Brgy 634",
      role: "Employer",
      roleColor: "bg-emerald-100 text-emerald-800",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      zone: "Zone 64",
      registered: "2026-02-20",
      lastSeen: "5 hours ago",
    },
    {
      id: "#U004",
      name: "Roberto Mendoza",
      role: "Applicant",
      roleColor: "bg-blue-100 text-blue-800",
      status: "Pending Verification",
      statusColor: "bg-yellow-100 text-yellow-700",
      zone: "Zone 64",
      registered: "2026-04-01",
      lastSeen: "Yesterday",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">All Users</h2>
          <p className="text-sm text-gray-500">{users.length} total residents & businesses | 95% verified</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Bulk Actions
          </button>
          <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Export Users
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
              <input type="text" placeholder="Search users..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Roles</option>
              <option>Admin</option>
              <option>Applicant</option>
              <option>Employer</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending Verification</option>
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
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">User ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Zone</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Registered</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Last Seen</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono font-semibold text-sm text-gray-900">{user.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${user.role === 'Admin' ? 'bg-purple-100' : user.role === 'Employer' ? 'bg-emerald-100' : 'bg-blue-100'}`}>
                        <span className={`text-xs font-bold ${user.role === 'Admin' ? 'text-purple-800' : user.role === 'Employer' ? 'text-emerald-800' : 'text-blue-800'}`}>
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="font-bold text-gray-900">{user.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${user.roleColor}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${user.statusColor}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-sm">
                      {user.zone}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                    {user.registered}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs ${user.lastSeen === 'Now' ? 'bg-green-100 text-green-800' : user.lastSeen === '2 hours ago' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'}`}>
                      {user.lastSeen}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap text-sm">
                    <div className="flex justify-end gap-2">
                      <button className="text-blue-600 hover:text-blue-900 text-xs font-semibold px-3 py-1 rounded hover:bg-blue-50">
                        Profile
                      </button>
                      <button className="text-gray-500 hover:text-gray-700 text-xs px-3 py-1 rounded hover:bg-gray-100">
                        Activity
                      </button>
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


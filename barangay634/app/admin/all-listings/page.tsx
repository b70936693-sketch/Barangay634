"use client";

export default function AllListingsPage() {
  const listings = [
    {
      id: "#JL001",
      title: "Store Cashier - Immediate Hire",
      employer: "JobBites (Jollibee Brgy 634)",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 23,
      posted: "2026-04-04",
      expires: "2026-04-25",
      salary: "₱600/day",
    },
    {
      id: "#JL002",
      title: "Delivery Rider (Sampaloc Boundary)",
      employer: "7-Eleven Brgy 634",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 67,
      posted: "2026-04-03",
      expires: "2026-05-03", 
      salary: "₱500 + incentives",
    },
    {
      id: "#JL003",
      title: "Stock Clerk - Grocery Dept",
      employer: "Barangay Mart",
      status: "Pending Approval",
      statusColor: "bg-yellow-100 text-yellow-700",
      applications: 12,
      posted: "2026-04-02",
      expires: "2026-04-20",
      salary: "₱550/day",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">All Job Listings</h2>
          <p className="text-sm text-gray-500">{listings.length} active jobs | {listings.reduce((sum, l) => sum + l.applications, 0)} applications</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Approve Selected
          </button>
          <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Archive Selected
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 -translate-y-1/2" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" placeholder="Search listings..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending Approval</option>
              <option>Expired</option>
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
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Listing ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Employer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Applications</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Salary</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Expires</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono font-semibold text-sm text-gray-900">{listing.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900 text-sm">{listing.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 text-sm">{listing.employer}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${listing.statusColor}`}>
                      {listing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                      {listing.applications}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-bold text-gray-900 text-sm">{listing.salary}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {listing.expires}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap text-sm">
                    <div className="flex justify-end gap-2">
                      <button className="text-blue-600 hover:text-blue-900 text-xs font-semibold px-3 py-1 rounded hover:bg-blue-50">
                        View
                      </button>
                      {listing.status === 'Pending Approval' && (
                        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg shadow-sm">
                          Approve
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


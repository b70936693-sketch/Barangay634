"use client";

export default function JobPostsPage() {
  const jobPosts = [
    {
      id: 1,
      title: "Store Cashier - Immediate Hire",
      employer: "JobBites (Jollibee Brgy 634)",
      applicants: 23,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      posted: "April 4, 2026",
      expires: "April 25, 2026",
      salary: "₱600/day",
      type: "Full-time",
    },
    {
      id: 2,
      title: "Delivery Rider (Boundary: Sampaloc)",
      employer: "7-Eleven Brgy 634",
      applicants: 67,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      posted: "April 3, 2026",
      expires: "May 3, 2026",
      salary: "₱500 + incentives",
      type: "Part-time",
    },
    {
      id: 3,
      title: "Stock Clerk - Grocery Department",
      employer: "Barangay Mart",
      applicants: 12,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      posted: "April 2, 2026",
      expires: "April 20, 2026",
      salary: "₱550/day",
      type: "Full-time",
    },
    {
      id: 4,
      title: "Security Guard (Night Shift)",
      employer: "Barangay Mart",
      applicants: 8,
      status: "Closed - Filled",
      statusColor: "bg-gray-100 text-gray-600",
      posted: "March 30, 2026",
      expires: "April 15, 2026",
      salary: "₱650/night",
      type: "Full-time",
    },
    {
      id: 5,
      title: "Sari-Sari Store Helper",
      employer: "Sari-Sari Store Ni Aling Nena",
      applicants: 3,
      status: "Pending Review",
      statusColor: "bg-yellow-100 text-yellow-700",
      posted: "April 6, 2026",
      expires: "April 20, 2026",
      salary: "₱400/day",
      type: "Part-time",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Job Posts Management</h2>
          <p className="text-sm text-gray-500">Total: {jobPosts.length} posts | {jobPosts.filter(p => p.status === 'Active').length} active</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Approve Selected
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            New Post
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 -translate-y-1/2" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" placeholder="Search job posts..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending Review</option>
              <option>Closed</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Employers</option>
              <option>JobBites</option>
              <option>7-Eleven</option>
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
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Employer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Applicants</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Salary</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Expires</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {jobPosts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{post.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">{post.employer}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {post.applicants}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${post.statusColor}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-semibold text-gray-900 text-sm">{post.salary}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {post.expires}
                  </td>
                  <td className="px-6 py-4 text-right text-sm">
                    <div className="flex justify-end gap-2">
                      <button className="text-blue-600 hover:text-blue-900 font-semibold text-xs">View</button>
                      <button className={`text-xs font-semibold px-3 py-1 rounded ${post.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' : post.status === 'Active' ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                        {post.status === 'Pending Review' ? 'Approve' : post.status === 'Active' ? 'Pause' : 'Reopen'}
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


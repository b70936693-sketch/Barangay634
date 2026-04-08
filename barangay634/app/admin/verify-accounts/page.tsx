"use client";

export default function VerifyAccountsPage() {
  const verifications = [
    {
      id: 8472,
      name: "Maria Santos - Store Cashier Applicant", 
      type: "Applicant",
      status: "Approved ✅",
      statusColor: "bg-green-100 text-green-700",
      documents: ["Residency Cert", "UMID", "NBI"],
      date: "2026-04-07",
    },
    {
      id: 8471,
      name: "7-Eleven Brgy 634 - Employer Registration",
      type: "Employer",
      status: "Pending Review ⏳",
      statusColor: "bg-yellow-100 text-yellow-700",
      documents: ["Business Permit", "DTI Reg (Pending)", "Lease"],
      date: "2026-04-07",
    },
    {
      id: 8470,
      name: "Roberto Mendoza - Delivery Rider",
      type: "Applicant", 
      status: "Rejected ❌",
      statusColor: "bg-red-100 text-red-700",
      documents: ["Residency Cert", "License"],
      date: "2026-04-06",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Verify Accounts</h2>
          <p className="text-sm text-gray-500">Review resident verifications | {verifications.length} total | {verifications.filter(v => v.status.includes('Pending')).length} pending</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
            Bulk Approve
          </button>
          <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold">
            Export Records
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
              <input type="text" placeholder="Search residents..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Pending Review</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-semibold">
              Quick Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Resident</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Documents</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {verifications.map((verification) => (
                <tr key={verification.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4"/>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{verification.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold`}>
                      {verification.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${verification.statusColor}`}>
                      {verification.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {verification.documents.map((doc, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 text-xs rounded-full">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                    {verification.date}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      {verification.status.includes('Pending') ? (
                        <>
                          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-colors">
                            Approve
                          </button>
                          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-colors">
                            Reject
                          </button>
                        </>
                      ) : (
                        <button className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded text-xs font-semibold">
                          View History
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

      <div className="flex justify-between items-center text-xs text-gray-500 pt-4">
        <span>Showing 1 to {verifications.length} of {verifications.length} verifications</span>
        <div className="flex gap-1">
          <button className="bg-white border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-50">Previous</button>
          <button className="bg-blue-600 text-white border border-blue-600 px-3 py-1.5 rounded font-semibold shadow-sm">1</button>
          <button className="bg-white border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-50">Next</button>
        </div>
      </div>
    </div>
  );
}


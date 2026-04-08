"use client";

export default function VerificationsPage() {
  const pendingVerifications = [
    {
      id: 1,
      name: "Carmen Villanueva - Residency",
      type: "Applicant Verification",
      submitted: "April 7, 2026 10:30 AM",
      status: "Pending Review",
      statusColor: "bg-yellow-100 text-yellow-700",
      documents: ["Barangay Residency", "Valid ID"],
    },
    {
      id: 2,
      name: "7-Eleven Brgy 634 - Business Permit",
      type: "Employer Verification",
      submitted: "April 7, 2026 09:15 AM",
      status: "Pending Documents", 
      statusColor: "bg-orange-100 text-orange-700",
      documents: ["Business Permit (Pending)", "DTI Registration"],
    },
    {
      id: 3,
      name: "Roberto Mendoza - UMID & Brgy Cert",
      type: "Applicant Verification",
      submitted: "April 6, 2026 03:45 PM",
      status: "Ready for Review",
      statusColor: "bg-blue-100 text-blue-700",
      documents: ["UMID", "Barangay Certificate"],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Verifications Management</h2>
          <p className="text-sm text-gray-500">Total pending: {pendingVerifications.length} | Review & approve resident documents</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Bulk Approve
          </button>
          <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold">
            Export List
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
              <input type="text" placeholder="Search verifications..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"/>
            </div>
            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
              <option>All Status</option>
              <option>Pending Review</option>
              <option>Pending Documents</option>
              <option>Ready for Review</option>
            </select>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-semibold">
              Advanced Filter
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {pendingVerifications.map((verification) => (
            <div key={verification.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-3 rounded-xl shadow-sm ${verification.status === 'Ready for Review' ? 'bg-blue-50 border-2 border-blue-200' : verification.status === 'Pending Documents' ? 'bg-orange-50 border-2 border-orange-200' : 'bg-yellow-50 border-2 border-yellow-200'}`}>
                    <svg className={`w-8 h-8 ${verification.status === 'Ready for Review' ? 'text-blue-600' : verification.status === 'Pending Documents' ? 'text-orange-600' : 'text-yellow-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl text-gray-900 truncate">{verification.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{verification.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-3 py-1.5 rounded-full text-sm font-bold ${verification.statusColor}`}>
                    {verification.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Submitted</p>
                  <p className="font-mono text-sm text-gray-900">{verification.submitted}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Documents</p>
                  <div className="flex flex-wrap gap-1">
                    {verification.documents.map((doc, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-xs rounded-full">
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-xl text-sm shadow-lg hover:shadow-xl transition-all">
                  <span className="w-5 h-5 inline-block mr-2 bg-white rounded">✓</span>
                  Approve
                </button>
                <button className="flex-1 border-2 border-gray-200 hover:border-gray-400 bg-white font-bold py-3 px-6 rounded-xl text-sm shadow-sm hover:shadow-md transition-all">
                  View Documents
                </button>
                <button className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-6 rounded-xl text-sm shadow-lg hover:shadow-xl transition-all">
                  <span className="w-5 h-5 inline-block mr-2 bg-white rounded">✕</span>
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


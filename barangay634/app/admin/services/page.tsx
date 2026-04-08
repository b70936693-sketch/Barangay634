"use client";

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      name: "Brgy Clearance Issuance",
      category: "Government Services",
      provider: "Barangay Hall",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 23,
      fee: "₱50",
      duration: "1-2 days",
      requirements: 3,
    },
    {
      id: 2,
      name: "Business Permit Renewal",
      category: "Business Services",
      provider: "Treasurer's Office",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 12,
      fee: "₱1,200",
      duration: "3-5 days",
      requirements: 5,
    },
    {
      id: 3,
      name: "Residency Certificate",
      category: "Government Services",
      provider: "Barangay Hall",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 45,
      fee: "₱20",
      duration: "Same day",
      requirements: 2,
    },
    {
      id: 4,
      name: "Cedula (Community Tax)",
      category: "Government Services",
      provider: "Treasurer's Office",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      applications: 67,
      fee: "₱100-300",
      duration: "Same day",
      requirements: 1,
    },
    {
      id: 5,
      name: "Indigency Certificate",
      category: "Government Services",
      provider: "Barangay Hall",
      status: "Maintenance",
      statusColor: "bg-yellow-100 text-yellow-700",
      applications: 8,
      fee: "Free",
      duration: "1-2 days",
      requirements: 4,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-1">Barangay Services</h2>
          <p className="text-sm text-gray-500">Manage clearance, permits, and certificates | {services.length} services</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
            Add Service
          </button>
          <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold">
            Categories
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="group bg-white hover:bg-gray-50 rounded-xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${service.status === 'Active' ? 'bg-emerald-100 border-2 border-emerald-200' : 'bg-yellow-100 border-2 border-yellow-200'}`}>
                  <svg className={`w-6 h-6 ${service.status === 'Active' ? 'text-emerald-600' : 'text-yellow-600'}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{service.name}</h3>
                  <p className="text-sm text-gray-500">{service.category}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${service.statusColor}`}>
                {service.status}
              </span>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Provider</span>
                <span className="font-semibold text-gray-900">{service.provider}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Applications</span>
                <span className="font-bold text-blue-600">{service.applications}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Fee</span>
                <span className={`font-semibold ${service.fee === 'Free' ? 'text-emerald-600' : 'text-gray-900'}`}>{service.fee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Processing</span>
                <span className="font-semibold text-gray-900">{service.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm text-gray-500">Requirements:</span>
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className={`w-5 h-5 rounded-full border-2 ${i < service.requirements ? 'bg-blue-600 border-blue-600' : 'bg-gray-200 border-gray-300'}`}></div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-xl text-sm shadow-sm hover:shadow-md transition-all group-hover:scale-[1.02]">
                View Applications
              </button>
              <button className={`flex-1 font-semibold py-3 px-4 rounded-xl text-sm shadow-sm transition-all group-hover:scale-[1.02] ${
                service.status === 'Active' 
                  ? 'bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300' 
                  : 'bg-yellow-600 hover:bg-yellow-700 text-white'
              }`}>
                {service.status === 'Active' ? 'Pause Service' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


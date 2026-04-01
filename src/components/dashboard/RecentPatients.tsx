
export function RecentPatients() {
  const patients = [
    {
      initials: 'MS',
      name: 'Meera Sharma',
      pid: 'PHY-10492',
      lastVisit: '24 Oct, 2023',
      status: 'ACTIVE',
      statusColor: 'bg-green-100 text-green-700',
      initialsBg: 'bg-yellow-100 text-yellow-600',
    },
    {
      initials: 'RK',
      name: 'Rajesh Kumar',
      pid: 'CHI-09821',
      lastVisit: '22 Oct, 2023',
      status: 'INACTIVE',
      statusColor: 'bg-red-100 text-red-700',
      initialsBg: 'bg-green-100 text-green-600',
    },
    {
      initials: 'AS',
      name: 'Anita Singh',
      pid: 'PHY-11204',
      lastVisit: '20 Oct, 2023',
      status: 'ACTIVE',
      statusColor: 'bg-green-100 text-green-700',
      initialsBg: 'bg-blue-100 text-blue-600',
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex-1">
      <div className="p-6 flex justify-between items-center border-b border-slate-50">
        <h3 className="font-bold text-slate-800">Recent Patients</h3>
        <button className="text-[#3b82f6] text-xs font-bold hover:underline">View All</button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#e0f4f4] text-[10px] uppercase tracking-wider text-slate-600">
              <th className="px-6 py-3 font-semibold w-[45%]">Name</th>
              <th className="px-6 py-3 font-semibold">PID</th>
              <th className="px-6 py-3 font-semibold">Last Visit</th>
              <th className="px-6 py-3 font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-sm">
            {patients.map((patient, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="px-6 py-4 flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${patient.initialsBg}`}>
                    {patient.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">{patient.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500">{patient.pid}</td>
                <td className="px-6 py-4 text-slate-500">{patient.lastVisit}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${patient.statusColor}`}>
                    {patient.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

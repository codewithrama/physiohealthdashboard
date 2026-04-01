import { Users, Calendar, Banknote, ClipboardClock, BriefcaseMedical } from 'lucide-react';

export function StatCards() {
  const stats = [
    {
      title: 'TOTAL PATIENTS',
      value: '2,840',
      change: '+12%',
      trend: 'up',
      icon: <Users size={20} className="text-[#138db5]" />,
      iconBg: 'bg-[#ddf2fb]',
      trendBg: 'bg-green-100 text-green-700'
    },
    {
      title: 'APPOINTMENTS',
      value: '42',
      change: '+5%',
      trend: 'up',
      icon: <Calendar size={20} className="text-[#138db5]" />,
      iconBg: 'bg-[#ddf2fb]',
      trendBg: 'bg-green-100 text-green-700'
    },
    {
      title: 'REVENUE (MO)',
      value: '₹8,45,200',
      change: '-2%',
      trend: 'down',
      icon: <Banknote size={20} className="text-[#138db5]" />,
      iconBg: 'bg-[#ddf2fb]',
      trendBg: 'bg-red-100 text-red-700'
    },
    {
      title: 'PENDING',
      value: '₹1,12,000',
      change: 'Stable',
      trend: 'neutral',
      icon: <ClipboardClock size={20} className="text-[#138db5]" />,
      iconBg: 'bg-[#ddf2fb]',
      trendBg: 'bg-slate-200 text-slate-700'
    },
    {
      title: 'ACTIVE STAFF',
      value: '18/20',
      change: '100%',
      trend: 'up',
      icon: <BriefcaseMedical size={20} className="text-[#138db5]" />,
      iconBg: 'bg-[#ddf2fb]',
      trendBg: 'bg-green-100 text-green-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
              {stat.icon}
            </div>
            <div className={`px-2 py-0.5 rounded-full text-xs font-semibold ${stat.trendBg}`}>
              {stat.change} {stat.trend === 'up' ? '↗' : stat.trend === 'down' ? '↘' : ''}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-500 mb-1">{stat.title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

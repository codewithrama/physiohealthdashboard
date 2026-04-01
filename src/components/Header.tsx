import { Search, Bell, HelpCircle } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between h-16 px-8 bg-white border-b border-slate-200">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search patients, records or staff..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5ab2b2] focus:border-transparent text-sm"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-6 ml-4">
        <button className="text-slate-500 hover:text-slate-700 relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="text-slate-500 hover:text-slate-700">
          <HelpCircle size={20} />
        </button>
        <div className="flex items-center space-x-3 border-l border-slate-200 pl-6 cursor-pointer">
          <span className="text-sm font-medium text-slate-700">CMS Portal</span>
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
             {/* Using a placeholder gradient for the persona */}
             <div className="w-full h-full bg-gradient-to-tr from-slate-800 to-slate-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">M</span>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}

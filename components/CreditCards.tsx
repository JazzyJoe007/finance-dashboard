import React from 'react';
import { AppState } from '../types';
import { CreditCard as CardIcon, Calendar, AlertCircle } from 'lucide-react';

export const CreditCards: React.FC<{ data: AppState }> = ({ data }) => {
  const formatIN = (num: number) => num.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <div>
            <h2 className="text-2xl font-bold text-white">Credit Cards</h2>
            <p className="text-slate-400 text-sm">Managing {data.creditCards.length} Cards</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Add Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.creditCards.map((card) => {
           const utilization = (card.balance / card.limit) * 100;
           const isHighUtilization = utilization > 30;

           return (
             <div key={card.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
                {/* Card Visual */}
                <div className={`${card.color} p-5 h-40 relative flex flex-col justify-between shadow-inner`}>
                   <div className="flex justify-between items-start z-10">
                      <span className="text-white/90 font-medium text-sm">{card.bank}</span>
                      <CardIcon className="text-white/80" size={20} />
                   </div>
                   <div className="z-10">
                      <p className="text-white/80 text-xs mb-1">Current Balance</p>
                      <p className="text-2xl font-bold text-white">₹{formatIN(card.balance)}</p>
                   </div>
                   <div className="flex justify-between items-end z-10">
                      <p className="text-white/90 font-mono tracking-wider text-sm">•••• {card.last4}</p>
                      <p className="text-white/90 text-xs">{card.provider}</p>
                   </div>
                   {/* Abstract Pattern overlay */}
                   <div className="absolute inset-0 bg-white/5 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 to-transparent"></div>
                </div>

                {/* Details */}
                <div className="p-5 space-y-4 bg-slate-800 flex-1 flex flex-col justify-between">
                   <div>
                      <div className="flex justify-between text-xs mb-2">
                         <span className="text-slate-400">Limit: ₹{formatIN(card.limit)}</span>
                         <span className={`${isHighUtilization ? 'text-amber-400' : 'text-emerald-400'} font-medium`}>{utilization.toFixed(1)}% Used</span>
                      </div>
                      <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                         <div 
                           className={`h-full rounded-full ${isHighUtilization ? 'bg-amber-400' : 'bg-emerald-400'}`} 
                           style={{ width: `${utilization}%` }}
                         />
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-900/50 p-2 rounded border border-slate-700/50">
                         <div className="flex items-center gap-1.5 text-slate-400 text-[10px] mb-1">
                            <Calendar size={12} />
                            DUE DATE
                         </div>
                         <div className="text-slate-200 text-sm font-medium">{new Date(card.dueDate).toLocaleDateString()}</div>
                      </div>
                      <div className="bg-slate-900/50 p-2 rounded border border-slate-700/50">
                         <div className="flex items-center gap-1.5 text-slate-400 text-[10px] mb-1">
                            <AlertCircle size={12} />
                            APR
                         </div>
                         <div className="text-slate-200 text-sm font-medium">{card.apr}%</div>
                      </div>
                   </div>

                   <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-colors border border-slate-600 hover:border-slate-500">
                      Pay Bill
                   </button>
                </div>
             </div>
           )
        })}
      </div>
    </div>
  );
};
import React from 'react';
import { AppState } from '../types';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

export const Investments: React.FC<{ data: AppState }> = ({ data }) => {
  const totalValue = data.investments.reduce((sum, inv) => sum + (inv.shares * inv.currentPrice), 0);
  const totalCost = data.investments.reduce((sum, inv) => sum + (inv.shares * inv.costBasis), 0);
  const totalGain = totalValue - totalCost;
  const percentGain = (totalGain / totalCost) * 100;

  const allocationData = data.investments.map(inv => ({
    name: inv.ticker,
    value: inv.shares * inv.currentPrice
  }));
  
  const formatIN = (num: number) => num.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-slate-400 text-sm uppercase tracking-wider font-semibold mb-1">Total Portfolio Value</h2>
            <div className="text-4xl font-bold text-white mb-2">₹{formatIN(totalValue)}</div>
            <div className={`flex items-center gap-2 text-lg font-medium ${totalGain >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
               {totalGain >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
               <span>{totalGain >= 0 ? '+' : '-'}₹{formatIN(Math.abs(totalGain))} ({Math.abs(percentGain).toFixed(2)}%)</span>
               <span className="text-slate-500 text-sm font-normal ml-2">All time</span>
            </div>
          </div>
          
          <div className="h-32 w-32 relative">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                   <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                   >
                      {allocationData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                   </Pie>
                   <Tooltip formatter={(value: number) => `₹${formatIN(value)}`} />
                </PieChart>
             </ResponsiveContainer>
          </div>
       </div>

       <div className="grid grid-cols-1 gap-4">
          <h3 className="text-lg font-semibold text-slate-200">Holdings (Zerodha & Wint Wealth)</h3>
          {data.investments.map((inv) => {
             const value = inv.shares * inv.currentPrice;
             const gain = value - (inv.shares * inv.costBasis);
             const pGain = (gain / (inv.shares * inv.costBasis)) * 100;
             
             return (
               <div key={inv.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-slate-500 transition-all">
                  <div className="flex justify-between items-center">
                     <div className="flex items-center gap-4">
                        <div className="bg-slate-700 p-3 rounded-full text-slate-300 font-bold w-12 h-12 flex items-center justify-center border border-slate-600">
                           {inv.ticker[0]}
                        </div>
                        <div>
                           <div className="flex items-center gap-2">
                             <h3 className="text-lg font-bold text-white">{inv.name}</h3>
                             <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">{inv.platform}</span>
                           </div>
                           <p className="text-sm text-slate-400">{inv.shares} shares @ ₹{inv.currentPrice.toFixed(2)}</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <div className="text-lg font-bold text-white">₹{formatIN(value)}</div>
                        <div className={`text-sm font-medium ${gain >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                           {gain >= 0 ? '+' : ''}{pGain.toFixed(2)}%
                        </div>
                     </div>
                  </div>
                  {/* Mini Detail Footer */}
                  <div className="mt-4 pt-4 border-t border-slate-700/50 flex gap-6 text-xs text-slate-500">
                     <div>
                        <span className="block mb-1">Cost Basis</span>
                        <span className="text-slate-300">₹{inv.costBasis.toFixed(2)}</span>
                     </div>
                     <div>
                        <span className="block mb-1">Type</span>
                        <span className="text-slate-300">{inv.type}</span>
                     </div>
                  </div>
               </div>
             )
          })}
       </div>
    </div>
  );
};
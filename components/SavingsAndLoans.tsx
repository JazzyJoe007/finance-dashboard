import React, { useState, useMemo } from 'react';
import { AppState } from '../types';
import { Landmark, ReceiptIndianRupee, Percent, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  Tooltip, CartesianGrid, Legend 
} from 'recharts';

export const SavingsAndLoans: React.FC<{ data: AppState }> = ({ data }) => {
  const [chartView, setChartView] = useState<'total' | 'breakdown'>('total');

  const formatIN = (num: number) => num.toLocaleString('en-IN', { 
    maximumFractionDigits: 0,
    style: 'currency',
    currency: 'INR'
  });
  
  // Format large numbers for Axis (e.g., 2.5L)
  const formatAxis = (num: number) => {
    if (num >= 100000) return `${(num/100000).toFixed(1)}L`;
    if (num >= 1000) return `${(num/1000).toFixed(0)}k`;
    return num.toString();
  };

  const totalSavings = data.savingsAccounts.reduce((acc, curr) => acc + curr.balance, 0);

  // Calculate Growth (Last month vs Previous month)
  const growthStats = useMemo(() => {
     let currentTotal = 0;
     let prevTotal = 0;
     
     data.savingsAccounts.forEach(acc => {
        if (acc.history.length >= 2) {
            currentTotal += acc.history[acc.history.length - 1].balance;
            prevTotal += acc.history[acc.history.length - 2].balance;
        }
     });
     
     const diff = currentTotal - prevTotal;
     const percent = prevTotal ? ((diff / prevTotal) * 100) : 0;
     return { diff, percent };
  }, [data.savingsAccounts]);

  // Prepare Data for Chart
  const chartData = useMemo(() => {
    if (data.savingsAccounts.length === 0) return [];
    
    // Gather all unique dates and sort them
    const allDates = Array.from(new Set(
        data.savingsAccounts.flatMap(acc => acc.history.map(h => h.date))
    )).sort();

    return allDates.map((date: unknown) => {
        const dateStr = date as string;
        const item: any = { 
            date: dateStr,
            formattedDate: new Date(dateStr).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })
        };
        let total = 0;
        data.savingsAccounts.forEach(acc => {
            const entry = acc.history.find(h => h.date === dateStr);
            const val = entry ? entry.balance : 0;
            item[acc.id] = val; // Store by ID for breakdown view
            item[acc.name] = val; // Store by Name for tooltip
            total += val;
        });
        item.Total = total;
        return item;
    });
  }, [data.savingsAccounts]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-fade-in">
        {/* Savings Section */}
        <section>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Landmark className="text-blue-400" /> Savings Accounts
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                        Detailed analysis of your liquidity across {data.savingsAccounts.length} banks
                    </p>
                </div>
                
                {/* Aggregate Summary Box */}
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-8 shadow-sm">
                   <div>
                       <p className="text-slate-400 text-[10px] uppercase tracking-wider font-bold mb-1">Total Available</p>
                       <p className="text-2xl font-bold text-white">{formatIN(totalSavings)}</p>
                   </div>
                   <div className="h-8 w-px bg-slate-700"></div>
                   <div>
                       <p className="text-slate-400 text-[10px] uppercase tracking-wider font-bold mb-1">Monthly Growth</p>
                       <div className={`flex items-center gap-1 font-medium ${growthStats.percent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                           {growthStats.percent >= 0 ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                           <span className="text-lg">{Math.abs(growthStats.percent).toFixed(1)}%</span>
                           <span className="text-xs text-slate-500 font-normal ml-1">
                               ({growthStats.diff >= 0 ? '+' : '-'}{formatIN(Math.abs(growthStats.diff))})
                           </span>
                       </div>
                   </div>
                </div>
            </div>

            {/* Main Interactive Chart */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-100">Balance History</h3>
                        <p className="text-xs text-slate-400">Tracking balance trends over the last 6 months</p>
                    </div>
                    <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700">
                        <button 
                            onClick={() => setChartView('total')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${chartView === 'total' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                        >
                            Total Growth
                        </button>
                        <button 
                            onClick={() => setChartView('breakdown')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${chartView === 'breakdown' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                        >
                            Compare Accounts
                        </button>
                    </div>
                </div>

                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                                {data.savingsAccounts.map((acc, idx) => (
                                    <linearGradient key={acc.id} id={`color-${acc.id}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0}/>
                                    </linearGradient>
                                ))}
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis 
                                dataKey="formattedDate" 
                                stroke="#64748b" 
                                tick={{fill: '#94a3b8', fontSize: 12}}
                                tickLine={false}
                                axisLine={false}
                                dy={10}
                            />
                            <YAxis 
                                stroke="#64748b" 
                                tick={{fill: '#94a3b8', fontSize: 12}}
                                tickFormatter={formatAxis}
                                tickLine={false}
                                axisLine={false}
                                dx={-10}
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '0.5rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                itemStyle={{ padding: 0 }}
                                formatter={(value: number) => [formatIN(value), '']}
                                labelStyle={{ color: '#94a3b8', marginBottom: '0.5rem' }}
                            />
                            <Legend 
                                iconType="circle" 
                                wrapperStyle={{ paddingTop: '20px' }} 
                            />
                            
                            {chartView === 'total' ? (
                                <Area 
                                    type="monotone" 
                                    dataKey="Total" 
                                    stroke="#3b82f6" 
                                    strokeWidth={3}
                                    fill="url(#colorTotal)" 
                                    name="Total Net Savings"
                                    activeDot={{ r: 6, strokeWidth: 0, fill: '#60a5fa' }}
                                />
                            ) : (
                                data.savingsAccounts.map((acc, idx) => (
                                    <Area 
                                        key={acc.id}
                                        type="monotone" 
                                        dataKey={acc.id} 
                                        name={acc.bank}
                                        stroke={COLORS[idx % COLORS.length]} 
                                        strokeWidth={2}
                                        fill={`url(#color-${acc.id})`} 
                                        stackId="1"
                                    />
                                ))
                            )}
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Individual Account Snapshot Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.savingsAccounts.map(account => {
                     // Calculate individual growth
                     const history = account.history;
                     const current = history[history.length - 1]?.balance || 0;
                     const prev = history[history.length - 2]?.balance || 0;
                     const growth = current - prev;
                     const growthPercent = prev ? (growth / prev) * 100 : 0;

                    return (
                        <div key={account.id} className="group bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col justify-between hover:border-slate-500 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-slate-900 rounded-lg text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                                        <Wallet size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{account.bank}</h3>
                                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">{account.name}</p>
                                    </div>
                                </div>
                                <div className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-xs font-semibold text-emerald-400">
                                    {account.apy}% APY
                                </div>
                            </div>
                            
                            <div className="flex justify-between items-end mt-2">
                                <div>
                                    <p className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">Current Balance</p>
                                    <p className="text-2xl font-bold text-white">{formatIN(account.balance)}</p>
                                </div>
                                <div className={`text-right text-sm font-medium ${growth >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    <span className="flex items-center gap-1 justify-end">
                                        {growth >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                        {formatIN(Math.abs(growth))}
                                    </span>
                                    <span className="text-xs text-slate-500 font-normal">
                                        {growth >= 0 ? '+' : ''}{growthPercent.toFixed(1)}% vs last month
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>

        {/* Loans Section - Preserved */}
        <section className="pt-8 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <ReceiptIndianRupee className="text-rose-400" /> Loans & Liabilities
            </h2>
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-md">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-slate-900/50 border-b border-slate-700">
                                <th className="p-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Loan Details</th>
                                <th className="p-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Outstanding</th>
                                <th className="p-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Interest Rate</th>
                                <th className="p-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Monthly EMI</th>
                                <th className="p-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Next Payment</th>
                                <th className="p-4 text-slate-400 font-semibold text-xs uppercase tracking-wider w-48">Repayment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.loans.map(loan => {
                                const progress = ((loan.totalAmount - loan.remainingAmount) / loan.totalAmount) * 100;
                                return (
                                    <tr key={loan.id} className="border-b border-slate-700/50 hover:bg-slate-750 transition-colors">
                                        <td className="p-4">
                                            <div className="font-bold text-white">{loan.bank}</div>
                                            <div className="text-xs text-slate-400">{loan.name}</div>
                                        </td>
                                        <td className="p-4 text-white font-medium">₹{formatIN(loan.remainingAmount)}</td>
                                        <td className="p-4">
                                            <span className="bg-rose-900/20 text-rose-300 px-2.5 py-1 rounded text-xs font-bold border border-rose-800/30">
                                                {loan.interestRate}%
                                            </span>
                                        </td>
                                        <td className="p-4 text-white">₹{formatIN(loan.monthlyPayment)}</td>
                                        <td className="p-4 text-slate-300 text-sm">{new Date(loan.nextPaymentDate).toLocaleDateString()}</td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex-1 bg-slate-700 h-2 rounded-full overflow-hidden">
                                                    <div 
                                                        className="bg-emerald-500 h-full rounded-full" 
                                                        style={{ width: `${progress}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs font-medium text-emerald-400">{Math.round(progress)}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div className="mt-6 bg-gradient-to-r from-indigo-900/40 to-slate-900/40 p-5 rounded-xl border border-indigo-500/20 flex items-start gap-4">
                <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-300">
                    <Percent size={24} />
                </div>
                <div>
                    <h4 className="text-indigo-100 font-semibold mb-1">Interest Reduction Strategy</h4>
                    <p className="text-sm text-indigo-200/70 leading-relaxed">
                        Your Kotak Personal Loan is at 9.95% reducing balance. 
                        Prepaying just <span className="text-white font-medium">₹50,000</span> this year can save you approximately <span className="text-white font-medium">₹18,000</span> in interest over the remaining tenure.
                    </p>
                </div>
            </div>
        </section>
    </div>
  );
};
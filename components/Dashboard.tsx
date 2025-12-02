import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { AppState, PredictionData, FinancialGoal, UserPreferences } from '../types';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, CreditCard, Activity, IndianRupee, Settings, Check, X, TrendingDown } from 'lucide-react';

interface DashboardProps {
  data: AppState;
  predictions: PredictionData | null;
  onGeneratePrediction: () => void;
  isLoadingPredictions: boolean;
  onUpdatePreferences: (prefs: UserPreferences) => void;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const AVAILABLE_GOALS: FinancialGoal[] = [
  'Debt Reduction', 'Home Savings', 'Aggressive Investing', 'Retirement', 'Emergency Fund', 'Luxury Travel'
];

export const Dashboard: React.FC<DashboardProps> = ({ 
  data, 
  predictions, 
  onGeneratePrediction, 
  isLoadingPredictions,
  onUpdatePreferences
}) => {
  const [showSettings, setShowSettings] = useState(false);

  const totalSavings = useMemo(() => {
    return data.savingsAccounts.reduce((acc, account) => acc + account.balance, 0);
  }, [data.savingsAccounts]);

  // Calculate Net Worth
  const netWorth = useMemo(() => {
    const assets = totalSavings + data.investments.reduce((acc, inv) => acc + (inv.shares * inv.currentPrice), 0);
    const liabilities = data.loans.reduce((acc, ln) => acc + ln.remainingAmount, 0) + data.creditCards.reduce((acc, cc) => acc + cc.balance, 0);
    return assets - liabilities;
  }, [data, totalSavings]);

  // Investment Allocation for Chart
  const investmentData = useMemo(() => {
    return data.investments.map(inv => ({
      name: inv.ticker,
      value: inv.shares * inv.currentPrice
    }));
  }, [data.investments]);

  // Aggregate Savings History for Chart (Using the first account's dates for simplicity in this view)
  const savingsHistory = useMemo(() => {
    if(data.savingsAccounts.length === 0) return [];
    // simplified aggregation assuming aligned dates for mock data
    return data.savingsAccounts[0].history.map((h, index) => {
        let total = 0;
        data.savingsAccounts.forEach(acc => {
            if(acc.history[index]) total += acc.history[index].balance;
        });
        return { date: h.date, balance: total };
    });
  }, [data.savingsAccounts]);

  const formatIN = (num: number) => {
    return num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  };

  const toggleGoal = (goal: FinancialGoal) => {
    const currentGoals = data.preferences.goals;
    let newGoals: FinancialGoal[];
    if (currentGoals.includes(goal)) {
        newGoals = currentGoals.filter(g => g !== goal);
    } else {
        newGoals = [...currentGoals, goal];
    }
    onUpdatePreferences({ ...data.preferences, goals: newGoals });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Net Worth" 
          value={`₹${formatIN(netWorth)}`}
          icon={<Wallet className="text-emerald-400" />}
          trend="+2.5%"
          trendUp={true}
        />
        <StatCard 
          title="Total Savings" 
          value={`₹${formatIN(totalSavings)}`}
          icon={<IndianRupee className="text-blue-400" />}
          trend="+1.2%"
          trendUp={true}
        />
        <StatCard 
          title="Total Debt" 
          value={`₹${formatIN(data.loans.reduce((acc, l) => acc + l.remainingAmount, 0) + data.creditCards.reduce((acc, c) => acc + c.balance, 0))}`}
          icon={<CreditCard className="text-rose-400" />}
          trend="-0.5%"
          trendUp={true} 
          description="Loans & Cards"
        />
        <StatCard 
          title="Investments" 
          value={`₹${formatIN(data.investments.reduce((acc, i) => acc + (i.shares * i.currentPrice), 0))}`}
          icon={<TrendingUp className="text-purple-400" />}
          trend="+4.8%"
          trendUp={true}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Savings & Investments */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Savings Trend */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Savings Growth (Combined)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={savingsHistory}>
                  <defs>
                    <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9'}} 
                    itemStyle={{color: '#93c5fd'}}
                    formatter={(value: number) => [`₹${formatIN(value)}`, 'Balance']}
                  />
                  <Area type="monotone" dataKey="balance" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSavings)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Investment Portfolio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-100 mb-4">Portfolio Allocation</h3>
                <div className="h-48 w-full flex justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={investmentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {investmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{backgroundColor: '#1e293b', borderColor: '#334155'}} 
                        formatter={(value: number) => [`₹${formatIN(value)}`, 'Value']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                   {data.investments.map((inv, idx) => (
                     <div key={inv.id} className="flex justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                          <span className="text-slate-300">{inv.ticker}</span>
                        </div>
                        <span className="text-slate-100 font-medium">₹{formatIN(inv.shares * inv.currentPrice)}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm flex flex-col justify-between">
                <div>
                   <h3 className="text-lg font-semibold text-slate-100 mb-2">Loan Status</h3>
                   <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold text-white">Kotak PL</span>
                      <span className="text-slate-400 font-medium">9.95% Int.</span>
                   </div>
                   <p className="text-slate-400 text-sm">₹{formatIN(data.loans[0].monthlyPayment)} Monthly EMI</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700">
                   <h3 className="text-lg font-semibold text-slate-100 mb-2">Repayment Progress</h3>
                   {data.loans.map(loan => (
                     <div key={loan.id} className="mb-3">
                       <div className="flex justify-between text-xs text-slate-400 mb-1">
                         <span>{loan.name}</span>
                         <span>{Math.round((1 - loan.remainingAmount / loan.totalAmount) * 100)}% Paid</span>
                       </div>
                       <div className="w-full bg-slate-700 rounded-full h-2">
                         <div 
                           className="bg-emerald-500 h-2 rounded-full" 
                           style={{ width: `${(1 - loan.remainingAmount / loan.totalAmount) * 100}%` }}
                         ></div>
                       </div>
                       <div className="text-xs text-right mt-1 text-slate-500">
                         Remaining: ₹{formatIN(loan.remainingAmount)}
                       </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: AI Predictions & Cards */}
        <div className="space-y-6">
          
          {/* AI Prediction Widget */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-xl border border-indigo-700/50 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity size={120} />
            </div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                 <h3 className="text-xl font-bold text-white flex items-center gap-2">
                   <span className="bg-indigo-500 p-1 rounded-md"><Activity size={16} /></span>
                   Gemini Forecast
                 </h3>
                 <button 
                    onClick={() => setShowSettings(!showSettings)}
                    className="text-indigo-300 hover:text-white p-1 rounded hover:bg-indigo-800/50 transition-colors"
                    title="Customize Goals"
                 >
                    <Settings size={20} />
                 </button>
              </div>

              {showSettings && (
                 <div className="mb-6 bg-slate-900/80 p-4 rounded-lg border border-indigo-500/30 animate-fade-in">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-semibold text-indigo-200">Select Financial Goals</h4>
                        <button onClick={() => setShowSettings(false)}><X size={16} className="text-slate-400 hover:text-white" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {AVAILABLE_GOALS.map(goal => {
                            const isSelected = data.preferences.goals.includes(goal);
                            return (
                                <button
                                    key={goal}
                                    onClick={() => toggleGoal(goal)}
                                    className={`
                                        text-xs px-2.5 py-1 rounded-full border transition-all flex items-center gap-1
                                        ${isSelected 
                                            ? 'bg-indigo-500 border-indigo-400 text-white' 
                                            : 'bg-slate-800 border-slate-600 text-slate-400 hover:border-slate-500'
                                        }
                                    `}
                                >
                                    {isSelected && <Check size={10} />}
                                    {goal}
                                </button>
                            )
                        })}
                    </div>
                 </div>
              )}

              {!predictions && (
                 <div className="text-center py-8 text-indigo-200/60">
                    <p className="mb-4">Tap below to generate AI-powered insights tailored to your goals:</p>
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {data.preferences.goals.map(goal => (
                            <span key={goal} className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded border border-indigo-800">
                                {goal}
                            </span>
                        ))}
                    </div>
                    <button 
                      onClick={onGeneratePrediction}
                      disabled={isLoadingPredictions}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-2"
                    >
                      {isLoadingPredictions ? (
                          <>
                             <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                             Thinking...
                          </>
                      ) : "Generate Report"}
                    </button>
                 </div>
              )}

              {predictions && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-indigo-200 text-sm">Next Month Expenses</p>
                      <p className="text-2xl font-bold text-white">₹{formatIN(predictions.predictedTotalExpense)}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-indigo-200 text-sm">Financial Risk</p>
                       <p className={`text-xl font-bold ${predictions.riskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                         {predictions.riskScore}/100
                       </p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/5">
                    <p className="text-xs text-indigo-200 uppercase tracking-wider mb-2">AI Insights</p>
                    <ul className="space-y-2">
                      {predictions.insights.slice(0, 3).map((insight, i) => (
                        <li key={i} className="text-sm text-slate-200 flex gap-2">
                          <span className="text-indigo-400">•</span> {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t border-indigo-500/30">
                     <p className="text-xs text-indigo-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                         <TrendingDown size={12} /> Projected Spending Breakdown
                     </p>
                     <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                           <BarChart data={predictions.categories} layout="vertical" margin={{ left: 10, right: 10 }}>
                             <XAxis type="number" hide />
                             <YAxis 
                                dataKey="name" 
                                type="category" 
                                width={80} 
                                tick={{fill: '#c7d2fe', fontSize: 11, fontWeight: 500}} 
                                axisLine={false} 
                                tickLine={false} 
                             />
                             <Tooltip 
                                cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                                contentStyle={{
                                    backgroundColor: '#1e293b', 
                                    borderColor: '#4338ca', 
                                    borderRadius: '8px', 
                                    color: '#f8fafc',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }} 
                                formatter={(val:number) => [`₹${formatIN(val)}`, 'Projected']} 
                                itemStyle={{ color: '#818cf8' }}
                             />
                             <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={20}>
                                {predictions.categories.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                             </Bar>
                           </BarChart>
                        </ResponsiveContainer>
                     </div>
                  </div>

                  {predictions.actionableTips.length > 0 && (
                     <div className="bg-emerald-900/30 border border-emerald-800/50 p-3 rounded-lg">
                       <p className="text-xs text-emerald-300 font-bold mb-1">RECOMMENDATION</p>
                       <p className="text-sm text-emerald-100">{predictions.actionableTips[0]}</p>
                     </div>
                  )}

                  <div className="flex justify-center pt-2">
                    <button 
                        onClick={onGeneratePrediction}
                        disabled={isLoadingPredictions}
                        className="text-xs text-indigo-300 hover:text-white underline decoration-indigo-300/50"
                    >
                        {isLoadingPredictions ? "Updating..." : "Refresh Analysis"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Credit Cards Summary */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Cards Due Soon</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
               {data.creditCards.slice(0, 3).map(card => (
                 <div key={card.id} className="group p-4 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors border border-transparent hover:border-slate-600">
                    <div className="flex justify-between items-start mb-2">
                       <div className="flex items-center gap-3">
                          <div className={`w-10 h-6 rounded ${card.color}`}></div>
                          <div>
                            <p className="text-sm font-medium text-white">{card.name}</p>
                            <p className="text-xs text-slate-400">{card.bank}</p>
                          </div>
                       </div>
                       <p className="text-sm font-bold text-white">₹{formatIN(card.balance)}</p>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-slate-400">Due {new Date(card.dueDate).toLocaleDateString()}</span>
                       <button className="text-blue-400 hover:text-blue-300 font-medium">Pay Now</button>
                    </div>
                 </div>
               ))}
               <button className="w-full py-2 text-sm text-slate-400 hover:text-slate-200">View All Cards</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper Component for Stats
const StatCard: React.FC<{
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  trendUp?: boolean;
  description?: string;
}> = ({ title, value, icon, trend, trendUp, description }) => (
  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm hover:border-slate-600 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-900 rounded-lg border border-slate-700">
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trendUp ? 'text-emerald-400' : 'text-rose-400'}`}>
        {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {trend}
      </div>
    </div>
    <div>
      <h4 className="text-slate-400 text-sm font-medium">{title}</h4>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
      {description && <p className="text-xs text-slate-500 mt-2">{description}</p>}
    </div>
  </div>
);
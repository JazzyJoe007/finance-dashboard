
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Banknote, 
  PiggyBank, 
  Menu, 
  X,
  User,
  Smartphone,
  Wifi,
  WifiOff
} from 'lucide-react';
import { INITIAL_STATE } from './constants';
import { AppState, PredictionData, UserPreferences, Transaction } from './types';
import { Dashboard } from './components/Dashboard';
import { Investments } from './components/Investments';
import { CreditCards } from './components/CreditCards';
import { SavingsAndLoans } from './components/SavingsAndLoans';
import { DataSources } from './components/DataSources';
import { generateFinancialPredictions } from './services/geminiService';
import { fetchRealTransactions, supabase } from './services/supabaseClient';

// -- Navigation Items --
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'cards', label: 'Credit Cards', icon: CreditCard },
  { id: 'investments', label: 'Investments', icon: Banknote },
  { id: 'savings', label: 'Savings & Loans', icon: PiggyBank }, 
  { id: 'datasources', label: 'Data Sources', icon: Smartphone },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [data, setData] = useState<AppState>(INITIAL_STATE);
  const [predictions, setPredictions] = useState<PredictionData | null>(null);
  const [isLoadingPredictions, setIsLoadingPredictions] = useState(false);
  const [isConnectedToRealDB, setIsConnectedToRealDB] = useState(false);

  // -- Initial Load Effect --
  useEffect(() => {
    const initData = async () => {
      // Check if Supabase is configured
      if (supabase) {
        setIsConnectedToRealDB(true);
        const realTx = await fetchRealTransactions();
        if (realTx && realTx.length > 0) {
          // Map Supabase data to our App Type
          // This assumes your DB columns match the logic we discussed
          const mappedTx: Transaction[] = realTx.map((tx: any) => ({
            id: tx.id.toString(),
            date: new Date(tx.created_at).toISOString().split('T')[0],
            description: tx.description || 'Unknown',
            amount: Number(tx.amount),
            type: tx.type, // 'INCOME' | 'EXPENSE'
            category: tx.category || 'Uncategorized', // You might need AI categorization here later
            source: 'SMS'
          }));

          setData(prev => ({
            ...prev,
            recentTransactions: mappedTx,
            // You would also calculate account balances here based on transactions
          }));
        }
      }
    };

    initData();
  }, []);

  // -- Handlers --
  const handleGeneratePrediction = async () => {
    setIsLoadingPredictions(true);
    const result = await generateFinancialPredictions(data);
    if (result) {
      setPredictions(result);
    }
    setIsLoadingPredictions(false);
  };

  const handleUpdatePreferences = (newPrefs: UserPreferences) => {
    setData(prev => ({
        ...prev,
        preferences: newPrefs
    }));
  };

  // Close sidebar on route change (mobile)
  const navigate = (id: string) => {
    setActiveTab(id);
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden font-sans selection:bg-indigo-500/30">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-emerald-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              FS
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              FinSight AI
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
                    ${isActive 
                      ? 'bg-indigo-600/10 text-indigo-400 shadow-sm border border-indigo-600/20' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }
                  `}
                >
                  <Icon size={20} className={isActive ? 'text-indigo-400' : 'text-slate-500'} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* User Profile Mini */}
          <div className="p-4 border-t border-slate-800">
            <div className="flex items-center gap-3 px-2">
              <img 
                src={data.user.avatar} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border border-slate-700"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{data.user.name}</p>
                <p className="text-xs text-slate-500 truncate">{data.user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-6 lg:px-8 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-slate-400 hover:bg-slate-800 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold text-white capitalize hidden md:block">
              {NAV_ITEMS.find(i => i.id === activeTab)?.label}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
             {isConnectedToRealDB ? (
                <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400 flex items-center gap-2">
                  <Wifi size={14} />
                  <span>Real-Time Sync</span>
                </div>
             ) : (
                <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-medium text-amber-400 flex items-center gap-2">
                  <WifiOff size={14} />
                  <span>Mock Mode</span>
                </div>
             )}
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-slate-950 p-6 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <Dashboard 
                data={data} 
                predictions={predictions} 
                onGeneratePrediction={handleGeneratePrediction}
                isLoadingPredictions={isLoadingPredictions}
                onUpdatePreferences={handleUpdatePreferences}
              />
            )}
            {activeTab === 'investments' && <Investments data={data} />}
            {activeTab === 'cards' && <CreditCards data={data} />}
            {activeTab === 'savings' && <SavingsAndLoans data={data} />}
            {activeTab === 'datasources' && <DataSources data={data} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

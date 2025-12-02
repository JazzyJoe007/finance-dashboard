
import React from 'react';
import { AppState } from '../types';
import { Smartphone, Mail, RefreshCw, CheckCircle2, AlertCircle, MessageSquare, ShieldCheck, Zap } from 'lucide-react';

export const DataSources: React.FC<{ data: AppState }> = ({ data }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-white mb-2">Data Integrations</h2>
           <p className="text-slate-400 text-sm max-w-2xl">
              Manage how FinSight collects data from your devices and accounts. 
              We use read-only permissions to securely parse financial alerts.
           </p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
           <RefreshCw size={16} />
           Sync All Now
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Samsung SMS Card */}
         {data.dataSources.map(source => {
            const isSMS = source.type === 'SMS_ANDROID';
            const Icon = isSMS ? Smartphone : Mail;
            const SubIcon = isSMS ? MessageSquare : ShieldCheck;
            
            return (
               <div key={source.id} className="bg-slate-800 rounded-xl border border-slate-700 p-6 relative overflow-hidden group hover:border-slate-600 transition-all">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                     <Icon size={120} />
                  </div>
                  
                  <div className="relative z-10 flex flex-col h-full justify-between">
                     <div>
                        <div className="flex justify-between items-start mb-4">
                           <div className="p-3 bg-slate-900 rounded-lg border border-slate-700 text-indigo-400">
                              <Icon size={28} />
                           </div>
                           <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                              Connected
                           </div>
                        </div>
                        
                        <h3 className="text-lg font-bold text-white mb-1">{source.name}</h3>
                        <p className="text-sm text-slate-400 mb-4 font-mono">{source.detail}</p>
                        
                        <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 mb-4">
                           <div className="flex items-center gap-2 text-xs text-slate-300 mb-2">
                              <SubIcon size={14} className="text-indigo-400" />
                              <span className="font-semibold uppercase tracking-wide">
                                 {isSMS ? 'Samsung Messages' : 'Inbox Scan'}
                              </span>
                           </div>
                           <p className="text-xs text-slate-500 leading-relaxed">
                              {isSMS 
                                 ? 'Auto-detecting transaction SMS from HDFC, SBI, Kotak, and Credit Card providers.' 
                                 : 'Securely scanning read-only alerts for statements, contract notes (Zerodha), and bills.'
                              }
                           </p>
                        </div>
                     </div>

                     <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                        <span className="text-xs text-slate-500">Last synced: {source.lastSync}</span>
                        <button className="text-xs text-indigo-300 hover:text-white font-medium hover:underline">
                           Configure
                        </button>
                     </div>
                  </div>
               </div>
            );
         })}
      </div>

      {/* Sync Log Section */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
         <div className="p-4 border-b border-slate-700 bg-slate-850 flex justify-between items-center">
            <h3 className="font-semibold text-white flex items-center gap-2">
               <Zap size={16} className="text-yellow-400" />
               Recent Activity Log
            </h3>
            <span className="text-xs text-slate-500">Real-time feed</span>
         </div>
         <div className="divide-y divide-slate-700/50 max-h-64 overflow-y-auto">
            {data.syncLogs.map(log => (
               <div key={log.id} className="p-4 flex items-start gap-3 hover:bg-slate-750 transition-colors">
                  <div className="mt-0.5">
                     {log.status === 'SUCCESS' 
                        ? <CheckCircle2 size={16} className="text-emerald-500" /> 
                        : <AlertCircle size={16} className="text-rose-500" />
                     }
                  </div>
                  <div className="flex-1 min-w-0">
                     <div className="flex justify-between items-baseline mb-0.5">
                        <p className="text-sm font-medium text-slate-200">{log.message}</p>
                        <span className="text-[10px] text-slate-500 whitespace-nowrap ml-2">{log.time}</span>
                     </div>
                     <p className="text-xs text-indigo-400 flex items-center gap-1">
                        via {log.source}
                     </p>
                  </div>
               </div>
            ))}
         </div>
         <div className="p-3 bg-slate-900/30 text-center border-t border-slate-700">
            <button className="text-xs text-slate-400 hover:text-white">View Full History</button>
         </div>
      </div>
    </div>
  );
};

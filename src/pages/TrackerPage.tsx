import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { trackApplication } from '../lib/api';

export default function TrackerPage() {
  const [trustId, setTrustId] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trustId) return;
    setLoading(true);
    setError('');
    try {
      const res = await trackApplication(trustId);
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Failed to track application. Ensure the Trust ID is correct.');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8 w-full">
      <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-2xl shadow-slate-900/40">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Search size={24} />
          </div>
          <h2 className="font-serif text-3xl font-bold">Status Tracker</h2>
        </div>
        <p className="text-slate-400 text-sm mb-8">Enter your Student Trust ID to check the real-time status of your fee application. No login required.</p>
        
        <form onSubmit={handleSearch} className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="e.g. 2024-CSE-123"
              className="w-full pl-6 pr-4 py-4 bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition text-white placeholder:text-slate-500"
              value={trustId}
              onChange={(e) => setTrustId(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition disabled:opacity-50 flex items-center justify-center min-w-[120px] shadow-lg shadow-emerald-900/20"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Track'}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 rounded-xl bg-red-900/30 text-red-400 border border-red-500/20 text-sm font-medium">{error}</div>
        )}
      </div>

      <AnimatePresence>
        {data && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="bg-white p-8 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">Current Status: <span className="text-emerald-600 uppercase">{data.status.replace('_', ' ')}</span></h3>
            
            <div className="relative border-l-2 border-slate-200 ml-4 flex flex-col gap-8">
              {data.timeline.map((item: any, i: number) => {
                const isApproved = item.state === 'approved';
                const isRejected = item.state === 'rejected';
                const isPending = item.state.includes('pending');

                return (
                  <div key={i} className="relative pl-8">
                    <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white flex items-center justify-center border-2 border-slate-200">
                      {isApproved && <CheckCircle2 className="text-emerald-500" size={20} />}
                      {isRejected && <XCircle className="text-red-500" size={20} />}
                      {isPending && <Clock className="text-amber-500" size={20} />}
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-900 uppercase text-sm tracking-widest">{item.state.replace('_', ' ')}</h4>
                        <span className="text-xs text-slate-500">{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                      {item.comment && <p className="text-sm text-slate-700 mt-2 italic">"{item.comment}"</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

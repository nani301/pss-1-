import React, { useState } from 'react';
import { useAuth } from '../lib/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { adminLogin, adminVerifyOtp } from '../lib/api';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminDashboard() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [selectedApp, setSelectedApp] = useState<any>(null);
  
  if (!user) {
    return <AdminLogin onLogin={login} />;
  }

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-2">Admin Dashboard</h2>
          <p className="text-emerald-600 capitalize text-lg font-semibold tracking-wider uppercase">{user.role?.replace('_', ' ')} Portal</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="bg-white p-8 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-6">
            <h3 className="font-serif text-2xl font-bold text-slate-900">Pending Applications</h3>
            {/* Mock Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-sm font-medium text-slate-500">
                    <th className="pb-3 pr-4">App ID</th>
                    <th className="pb-3 pr-4">Trust ID</th>
                    <th className="pb-3 pr-4">Amount</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                      <td className="py-4 pr-4 font-mono font-medium text-slate-700">APP-84{i}2</td>
                      <td className="py-4 pr-4 text-slate-600">2024-CSE-00{i}</td>
                      <td className="py-4 pr-4 font-semibold text-slate-800">₹45,000</td>
                      <td className="py-4 pr-4">
                        <span className="inline-block px-3 py-1 bg-amber-50 text-amber-600 border border-amber-200/50 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          PENDING
                        </span>
                      </td>
                      <td className="py-4">
                        <button 
                          onClick={() => setSelectedApp({ id: `APP-84${i}2`, trustId: `2024-CSE-00${i}`, amount: 45000, status: 'PENDING', applicantName: 'John Doe', year: '2nd Year', gpa: '8.4', aadhar: '1234-5678-9012', reason: 'Financial support required for semester fees due to family constraints.', comments: [{ author: 'Branch Incharge', text: 'All documents verified, recommending approval.', date: '2 days ago' }] })}
                          className="text-emerald-600 hover:text-white hover:bg-emerald-600 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-sm hover:shadow-emerald-600/20 border border-emerald-100 hover:border-transparent"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-8">
          <div className="bg-slate-900 p-8 rounded-[32px] shadow-2xl shadow-slate-900/40 text-white flex flex-col gap-6">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-2">Quick Stats</h3>
              <p className="text-slate-400 text-sm">Overview for <strong className="text-white font-medium">{user.role === 'chairman' || user.role === 'super_incharge' ? 'All Branches' : 'Your Branch'}</strong></p>
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center pb-6 border-b border-slate-800">
                <span className="text-slate-400 font-medium">Total Students</span>
                <span className="font-serif text-3xl font-bold">1,248</span>
              </div>
              <div className="flex justify-between items-center pb-6 border-b border-slate-800">
                <span className="text-slate-400 font-medium">Applications Pending</span>
                <span className="font-serif text-3xl font-bold text-amber-400">12</span>
              </div>
              <div className="flex justify-between items-center pb-6 border-b border-slate-800">
                <span className="text-slate-400 font-medium">Today's Attendance</span>
                <span className="font-serif text-3xl font-bold text-emerald-400">86%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {selectedApp && (
          <ReviewModal app={selectedApp} onClose={() => setSelectedApp(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ReviewModal({ app, onClose }: { app: any, onClose: () => void }) {
  const [comment, setComment] = useState("");
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
        onClick={onClose}
      />
      <motion.div 
        initial={{ x: "100%", opacity: 0 }} 
        animate={{ x: 0, opacity: 1 }} 
        exit={{ x: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 border-l border-slate-200"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900">Application Review</h2>
            <p className="text-slate-500 font-mono text-sm mt-1 tracking-wider">{app.id}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors border border-slate-200 shadow-sm">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
          {/* Applicant Info */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Applicant Information</h4>
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div>
                <span className="block text-slate-500 mb-1">Name</span>
                <strong className="text-slate-900 font-medium">{app.applicantName}</strong>
              </div>
              <div>
                <span className="block text-slate-500 mb-1">Trust ID</span>
                <strong className="text-slate-900 font-mono">{app.trustId}</strong>
              </div>
              <div>
                <span className="block text-slate-500 mb-1">Academic Year</span>
                <strong className="text-slate-900 font-medium">{app.year}</strong>
              </div>
              <div>
                <span className="block text-slate-500 mb-1">GPA</span>
                <strong className="text-slate-900 font-medium">{app.gpa}</strong>
              </div>
              <div className="col-span-2">
                <span className="block text-slate-500 mb-1">Aadhar Number</span>
                <strong className="text-slate-900 font-mono">{app.aadhar}</strong>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Request Details</h4>
            <div className="bg-emerald-50 text-emerald-900 p-6 rounded-2xl border border-emerald-100/50 mb-4">
              <span className="block text-emerald-600/80 text-sm font-bold uppercase tracking-wider mb-2">Requested Amount</span>
              <span className="font-serif text-3xl font-bold">₹{app.amount.toLocaleString('en-IN')}</span>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <span className="block text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Reason</span>
              <p className="text-slate-700 leading-relaxed text-sm">{app.reason}</p>
            </div>
          </div>

          {/* Comments History */}
          <div className="border-t border-slate-100 pt-8">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Previous Comments</h4>
            <div className="flex flex-col gap-4">
              {app.comments.map((c: any, i: number) => (
                <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 relative">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-slate-800">{c.author}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{c.date}</span>
                  </div>
                  <p className="text-sm text-slate-600">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="p-6 border-t border-slate-200 bg-white shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
          <textarea 
            className="w-full text-sm p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 mb-4 resize-none transition-all placeholder:text-slate-400"
            rows={3}
            placeholder="Add a comment to your decision..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => { alert('Rejected!'); onClose(); }}
              className="py-4 px-6 rounded-2xl border border-rose-200 text-rose-600 font-bold hover:bg-rose-50 transition-colors shadow-sm"
            >
              Reject
            </button>
            <button 
              onClick={() => { alert('Approved!'); onClose(); }}
              className="py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-lg shadow-emerald-500/20"
            >
              Approve
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AdminLogin({ onLogin }: { onLogin: (u: any) => void }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await adminLogin(email);
      setStep(2);
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setLoading(true);
    try {
      const res = await adminVerifyOtp(email, otp);
      if (res.success) {
        onLogin({ email, role: res.role });
      } else {
        setError(res.error || 'Invalid OTP');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto w-full">
      <div className="bg-white p-8 lg:p-10 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-200 mt-12 w-full">
        <h2 className="font-serif text-4xl font-bold text-slate-900 mb-2">Admin Access</h2>
        <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Secure login for authorized personnel.</p>

        {step === 1 ? (
          <form onSubmit={handleSendOtp}>
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Admin Email</label>
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="chairman@psstrust.org" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
            </div>
            {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-sm font-medium">{error}</div>}
            <button disabled={loading} type="submit" className="w-full bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition disabled:opacity-50 shadow-xl shadow-slate-900/20">
              {loading ? 'Sending OTP...' : 'Send Login OTP'}
            </button>
            <p className="text-xs text-slate-400 text-center mt-6 uppercase tracking-wider font-semibold">Note: For testing, any email works, use OTP 123456. Use chairman@psstrust.org or super@psstrust.org for specific roles.</p>
          </form>
        ) : (
          <form onSubmit={handleVerify}>
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Enter 6-Digit OTP</label>
              <input required type="text" value={otp} onChange={e => setOtp(e.target.value)} placeholder="123456" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-center font-mono text-xl tracking-[0.5em]" />
              <p className="text-xs text-slate-500 mt-2 font-medium">Sent to {email}</p>
            </div>
            {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-sm font-medium">{error}</div>}
            <button disabled={loading} type="submit" className="w-full bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition disabled:opacity-50 shadow-lg shadow-emerald-500/20">
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
            <button type="button" onClick={() => setStep(1)} className="w-full text-slate-500 text-sm mt-6 font-bold uppercase tracking-wider hover:text-slate-900 transition-colors">Back to Email</button>
          </form>
        )}
      </div>
    </div>
  );
}

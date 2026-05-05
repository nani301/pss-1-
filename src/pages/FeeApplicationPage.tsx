import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { submitApplication } from '../lib/api';

export default function FeeApplicationPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successId, setSuccessId] = useState('');
  
  const [formData, setFormData] = useState({
    trustId: '', year: '', gpa: '', aadhar: '', amount: '', reason: ''
  });

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && !formData.trustId) return;
    if (step === 2) {
      setLoading(true);
      try {
        const res = await submitApplication(formData);
        if (res.success) {
          setSuccessId(res.applicationId);
          setStep(3);
        } else {
          setError(res.error || 'Failed to submit application.');
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
      return;
    }
    setStep(2);
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8 mb-20">
      <div className="bg-white p-8 lg:p-10 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.form key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} onSubmit={handleNext}>
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-2">Apply for Support</h2>
              <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Enter your Student Trust ID to begin the fee application process.</p>
              
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Student Trust ID</label>
                <input required type="text" value={formData.trustId} onChange={e => setFormData({...formData, trustId: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
              </div>
              
              <button type="submit" className="w-full bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition shadow-lg shadow-emerald-500/20">Verify ID</button>
            </motion.form>
          )}

          {step === 2 && (
            <motion.form key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} onSubmit={handleNext}>
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-2">Application Details</h2>
              <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Provide details about your current academic status and request.</p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Academic Year</label>
                  <input required type="text" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Latest GPA</label>
                  <input required type="text" value={formData.gpa} onChange={e => setFormData({...formData, gpa: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Aadhar Number</label>
                  <input required type="text" value={formData.aadhar} onChange={e => setFormData({...formData, aadhar: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Requested Amount (₹)</label>
                  <input required type="number" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Reason for Request</label>
                  <textarea required rows={4} value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none"></textarea>
                </div>
              </div>

              {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-sm font-medium">{error}</div>}
              
              <button disabled={loading} type="submit" className="w-full bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition shadow-lg shadow-emerald-500/20 disabled:opacity-50">
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8 border-[8px] border-emerald-100">
                <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">Application Submitted</h2>
              <p className="text-slate-600 mb-8 max-w-sm mx-auto">Your fee support application has been sent for Branch Incharge review.</p>
              <div className="bg-slate-50 border border-slate-200 py-6 px-8 rounded-2xl inline-block mb-10 shadow-inner">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Application ID</span>
                <strong className="text-2xl text-slate-900 font-mono tracking-widest">{successId}</strong>
              </div>
              <p className="text-sm text-slate-500 font-medium">You can use this ID or your Trust ID to track the status in the Tracker page.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

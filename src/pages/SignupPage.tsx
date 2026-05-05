import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { studentSignup, registerFace } from '../lib/api';
import { useNavigate } from 'react-router-dom';
import * as faceapi from 'face-api.js';

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ inviteCode: '', name: '', mobileNumber: '', sscDetails: '', course: '', branch: '' });
  const [trustId, setTrustId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isModelsLoaded, setIsModelsLoaded] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadModels = async () => {
      try {
        await faceapi.tf.ready();
        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri('/models'),
          faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
          faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
        ]);
        setIsModelsLoaded(true);
      } catch (err) {
        console.error('Model load error:', err);
      }
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: {} })
      .then(stream => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(() => setError('Could not access camera. Please check permissions.'));
  };

  useEffect(() => {
    if (step === 3 && isModelsLoaded) {
      startVideo();
    }
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, [step, isModelsLoaded]);

  // Face detection loop
  useEffect(() => {
    let intervalId: any;
    if (step === 3 && isModelsLoaded) {
      intervalId = setInterval(async () => {
        if (videoRef.current && videoRef.current.readyState === 4) {
          const detections = await faceapi
            .detectSingleFace(videoRef.current, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.3 }))
            .withFaceLandmarks()
            .withFaceDescriptor();
            
          setFaceDetected(!!detections);
        }
      }, 500);
    }
    return () => clearInterval(intervalId);
  }, [step, isModelsLoaded]);

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && formData.inviteCode !== '123456') { // Mock check
      setError('Invalid invite code. Please ask the Chairman.');
      return;
    }
    if (step === 2) {
      setLoading(true);
      try {
        const res = await studentSignup(formData);
        if (res.success) {
          setTrustId(res.student.trustId);
          setStep(3);
        } else {
          setError(res.error || 'Failed to sign up');
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
      return;
    }
    setError('');
    setStep(prev => prev + 1);
  };

  const handleFaceRegistration = async () => {
    if (!videoRef.current || !isModelsLoaded) return;
    setLoading(true);
    try {
      const detection = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.3 }))
        .withFaceLandmarks()
        .withFaceDescriptor();
      
      if (detection?.descriptor) {
        await registerFace({ trustId, descriptor: Array.from(detection.descriptor) });
        if (videoRef.current?.srcObject) {
           (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
        }
        alert('Face registered successfully! Your ID is ' + trustId + '. You can now mark attendance.');
        navigate('/attendance');
      } else {
        setError('No face detected. Please try again.');
      }
    } catch (err: any) {
      setError('Failed to capture face. ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8 mb-20 lg:mb-32">
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}`}>1</div>
        <div className="flex-1 h-1 bg-slate-200"><div className="h-full bg-emerald-600 transition-all" style={{ width: step >= 2 ? '100%' : '0%' }}></div></div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}`}>2</div>
        <div className="flex-1 h-1 bg-slate-200"><div className="h-full bg-emerald-600 transition-all" style={{ width: step >= 3 ? '100%' : '0%' }}></div></div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}`}>3</div>
      </div>

      <div className="bg-white p-8 lg:p-10 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.form key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} onSubmit={handleNext}>
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-2">Registration Invite</h2>
              <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Please enter the 6-digit invite code provided by your Branch Chairman.</p>
              
              <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Invite Code (try 123456)</label>
                <input required type="text" value={formData.inviteCode} onChange={e => setFormData({...formData, inviteCode: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-medium" />
              </div>
              
              {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-sm font-medium">{error}</div>}
              
              <button type="submit" className="w-full bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition shadow-lg shadow-emerald-500/20 mt-4">Continue</button>
            </motion.form>
          )}

          {step === 2 && (
            <motion.form key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} onSubmit={handleNext}>
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-2">Student Details</h2>
              <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Tell us about yourself. Your password will be automatically generated as PSS@MobileNumber.</p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Full Name</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Mobile Number</label>
                  <input required type="text" value={formData.mobileNumber} onChange={e => setFormData({...formData, mobileNumber: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">SSC Details / Roll No</label>
                  <input required type="text" value={formData.sscDetails} onChange={e => setFormData({...formData, sscDetails: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Course</label>
                  <select required value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none appearance-none">
                    <option value="">Select Course</option>
                    <option value="BTECH">B.Tech</option>
                    <option value="DIPLOMA">Diploma</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Branch</label>
                  <select required value={formData.branch} onChange={e => setFormData({...formData, branch: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none appearance-none">
                    <option value="">Select Branch</option>
                    <option value="HYD">Hyderabad</option>
                    <option value="WGL">Warangal</option>
                    <option value="NZB">Nizamabad</option>
                    <option value="KRM">Karimnagar</option>
                    <option value="KHM">Khammam</option>
                  </select>
                </div>
              </div>

              {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-sm font-medium">{error}</div>}
              
              <button disabled={loading} type="submit" className="w-full bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition shadow-lg shadow-emerald-500/20 disabled:opacity-50">
                {loading ? 'Submitting...' : 'Register Details'}
              </button>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-2">Face Registration</h2>
              <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Your Trust ID is <strong className="text-emerald-600 font-mono tracking-wider">{trustId}</strong>. Now, let's register your face for daily attendance. Make sure you are in a well-lit area.</p>
              
              <div className="relative aspect-video bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl overflow-hidden mb-8 flex items-center justify-center shadow-inner">
                {/* Mock Video Element */}
                <video ref={videoRef} className="w-full h-full object-cover absolute inset-0 z-10" muted autoPlay playsInline></video>
                {!loading && (
                    <div className="flex flex-col items-center justify-center gap-3 text-slate-400 z-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                        <span className="text-sm font-medium">Camera preview area</span>
                    </div>
                )}
              </div>

              {error && <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-sm font-medium">{error}</div>}
              
              <button onClick={handleFaceRegistration} disabled={loading} className="w-full bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition shadow-xl shadow-slate-900/20 disabled:opacity-50">
                {loading ? 'Processing Face...' : 'Start Camera & Register Face'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

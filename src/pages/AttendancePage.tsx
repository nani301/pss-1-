import React, { useState, useRef, useEffect } from 'react';
import { markAttendance, getStudent } from '../lib/api';
import * as faceapi from 'face-api.js';

export default function AttendancePage() {
  const [trustId, setTrustId] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [geoLoc, setGeoLoc] = useState<{lat: number, lng: number} | null>(null);
  const [isModelsLoaded, setIsModelsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  const startAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trustId) return;
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!isModelsLoaded) {
        throw new Error('Face recognition models are still loading. Please wait.');
      }

      // 1. Fetch student data
      const studentRes = await getStudent(trustId);
      if (!studentRes.success || !studentRes.student) {
        throw new Error('Student not found. Please check your Trust ID.');
      }

      const storedDescriptorArray = studentRes.student.descriptor;
      if (!storedDescriptorArray) {
         throw new Error('No registered face found. Please register your face first.');
      }

      // 2. Get location
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      setGeoLoc(coords);

      // 3. Start video
      if (!videoRef.current) return;
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      // Wait a sec for the camera focus
      await new Promise(r => setTimeout(r, 2000));
      
      const detection = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.3 }))
        .withFaceLandmarks()
        .withFaceDescriptor();
      
      if (!detection) {
        throw new Error('No face detected. Please look directly at the camera in a well lit area.');
      }

      // 4. Compare faces
      const storedDescriptor = new Float32Array(storedDescriptorArray);
      const distance = faceapi.euclideanDistance(detection.descriptor, storedDescriptor);

      if (distance > 0.6) {
         throw new Error(`Face did not match. Please try again. (distance: ${distance.toFixed(2)})`);
      }

      // 5. Send to backend
      const res = await markAttendance({ 
        trustId, 
        lat: coords.lat, 
        lng: coords.lng, 
        descriptor: Array.from(detection.descriptor) 
      });
      
      if (res.success) {
        setSuccess('Attendance marked successfully for today!');
      } else {
        setError(res.error || 'Failed to mark attendance.');
      }

      // Cleanup
      stream.getTracks().forEach(t => t.stop());
    } catch (err: any) {
      if (err.code && err.message) {
        setError('Location access required for attendance. ' + err.message);
      } else {
        setError(err.message);
      }
    } finally {
      if (videoRef.current?.srcObject) {
         (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto w-full">
      <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-3xl font-bold text-slate-900">Daily Attendance</h2>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-wider">Active Now</span>
        </div>
        <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8">Enter your Trust ID and allow camera + location access to securely mark your attendance.</p>

        <form onSubmit={startAttendance} className="flex flex-col gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Student Trust ID</label>
            <input required type="text" value={trustId} onChange={e => setTrustId(e.target.value)} placeholder="e.g. 2024-CSE-123" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none placeholder:text-slate-400 text-slate-900 font-medium" />
          </div>

          <div className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center border-2 border-dashed border-slate-300">
             <video ref={videoRef} className="w-full h-full object-cover absolute inset-0 z-10" muted autoPlay playsInline></video>
             {!loading && !videoRef.current?.srcObject && (
               <div className="flex flex-col items-center justify-center gap-3 text-slate-400 z-0">
                 <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                 <span className="text-sm font-medium">Scan face for biometric login</span>
               </div>
             )}
          </div>

          {error && <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm font-medium border border-red-100">{error}</div>}
          {success && <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-medium border border-emerald-100">{success}</div>}
          {geoLoc && <div className="text-xs text-slate-400 text-center uppercase tracking-wider font-semibold">Using Location: {geoLoc.lat.toFixed(4)}, {geoLoc.lng.toFixed(4)}</div>}

          <button disabled={loading} type="submit" className="w-full mt-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition shadow-lg shadow-emerald-500/20 disabled:opacity-50">
            {loading ? 'Verifying Identity...' : 'Verify Identity & Log Attendance'}
          </button>
        </form>
      </div>
    </div>
  );
}

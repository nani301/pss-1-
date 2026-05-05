export default function ImpactPage() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div className="bg-emerald-900 text-white p-8 sm:p-12 rounded-3xl shadow-xl border border-emerald-800 text-center">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Our Impact in Numbers</h2>
        <p className="text-emerald-100 max-w-xl mx-auto">See the difference we're making and have made over the past years across Telangana.</p>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-5xl font-bold text-emerald-600 mb-2">1,248</span>
          <span className="font-medium text-slate-700">Active Students</span>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-5xl font-bold text-emerald-600 mb-2">5</span>
          <span className="font-medium text-slate-700">Operational Branches</span>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-5xl font-bold text-emerald-600 mb-2">₹1.2Cr+</span>
          <span className="font-medium text-slate-700">Fee Support Disbursed</span>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-5xl font-bold text-emerald-600 mb-2">95%</span>
          <span className="font-medium text-slate-700">Graduation Rate</span>
        </div>
      </div>
    </div>
  );
}

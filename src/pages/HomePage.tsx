import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Heart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      {/* Hero */}
      <section className="relative rounded-[32px] bg-white overflow-hidden shadow-xl shadow-slate-200/50 p-10 lg:p-16 flex flex-col items-start gap-8 z-10 w-full">
        <div className="relative z-10 w-full max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-emerald-600 font-bold text-sm uppercase tracking-[0.2em] mb-4 block">
              Potukuchi Somasundara Social Welfare Trust
            </span>
            <h1 className="font-serif text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900 mb-6">
              Supporting Dreams for <br/><span className="text-emerald-600 italic">Underprivileged Students</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Digitizing educational support for BPL families across Telangana. From daily biometric attendance to transparent fee sponsorship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/apply" className="inline-flex items-center justify-center bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition gap-2">
                Apply for Support <ArrowRight size={18} />
              </Link>
              <Link to="/signup" className="inline-flex items-center justify-center border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition">
                Student Sign Up
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6">
        <FeatureCard 
          icon={<BookOpen size={24} className="text-emerald-600" />}
          title="Educational Support"
          desc="Full or partial fee reimbursements based on merit and financial need for B.Tech and Diploma students."
        />
        <FeatureCard 
          icon={<Users size={24} className="text-emerald-600" />}
          title="Daily Engagement"
          desc="Geofenced facial-recognition attendance ensures students are engaged at their respective branches safely."
        />
        <FeatureCard 
          icon={<Heart size={24} className="text-emerald-600" />}
          title="Holistic Welfare"
          desc="Beyond academics, we focus on overall student well-being and community impact in Telangana."
        />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-[24px] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-full bg-emerald-100/50 flex items-center justify-center mb-2">
        {icon}
      </div>
      <h3 className="font-serif text-2xl font-bold text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

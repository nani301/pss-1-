import { Link, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../lib/AuthProvider';
import { cn } from '../lib/utils';

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Impact', path: '/impact' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Tracker', path: '/tracker' },
  ];

  return (
    <div className="flex min-h-screen flex-col font-sans text-slate-800 bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 h-16 border-b-4 border-emerald-600 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 p-2 rounded-lg flex items-center justify-center font-serif font-bold text-xl">
                  P
                </div>
                <div>
                  <h1 className="text-lg font-bold leading-none tracking-tight">PSS Trust</h1>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Empowering Future Generations</p>
                </div>
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="text-sm font-medium hover:text-emerald-400 transition-colors">
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-emerald-400">{user.role}: {user.email || user.trustId}</span>
                  <button onClick={logout} className="text-sm font-medium text-slate-300 hover:text-white">Logout</button>
                  {user.role?.includes('incharge') || user.role === 'chairman' ? (
                    <Link to="/admin" className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 transition">Admin</Link>
                  ) : null}
                </div>
              ) : (
                <>
                  <Link to="/admin" className="text-sm font-medium text-slate-300 hover:text-white">Admin</Link>
                  <Link to="/signup" className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 transition">
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileOpen(true)} className="p-2 text-slate-300 hover:text-white">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-64 bg-slate-900 text-white z-50 p-6 flex flex-col md:hidden"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setMobileOpen(false)} className="p-2 text-slate-300 hover:text-white">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link key={link.name} to={link.path} onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-emerald-400">
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-4">
                {user ? (
                   <button onClick={() => { logout(); setMobileOpen(false); }} className="bg-slate-700 text-white px-4 py-2 rounded-md text-sm font-medium text-center">Logout</button>
                ) : (
                  <>
                    <Link to="/admin" onClick={() => setMobileOpen(false)} className="bg-slate-700 text-white px-4 py-2 rounded-md text-sm font-medium text-center">Admin Login</Link>
                    <Link to="/signup" onClick={() => setMobileOpen(false)} className="bg-emerald-600 text-white px-4 py-2 rounded-md text-sm font-medium text-center">Student Sign Up</Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-600 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="font-serif font-bold text-xl text-slate-900 mb-4">PSS Trust</div>
            <p className="text-sm max-w-sm text-slate-500">Empowering underprivileged students across Telangana through education and social welfare.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div>
              <h4 className="text-slate-900 font-bold mb-4">Quick Links</h4>
              <ul className="flex flex-col gap-2 text-sm font-medium">
                <li><Link to="/attendance" className="hover:text-emerald-600 transition-colors">Daily Attendance</Link></li>
                <li><Link to="/apply" className="hover:text-emerald-600 transition-colors">Apply for Support</Link></li>
                <li><Link to="/tracker" className="hover:text-emerald-600 transition-colors">Application Tracker</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold mb-4">Legal</h4>
              <ul className="flex flex-col gap-2 text-sm font-medium">
                <li><span className="hover:text-emerald-600 cursor-pointer transition-colors">Privacy Policy</span></li>
                <li><span className="hover:text-emerald-600 cursor-pointer transition-colors">Terms & Conditions</span></li>
                <li><span className="hover:text-emerald-600 cursor-pointer transition-colors">Data Retention</span></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

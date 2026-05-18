import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  Activity, 
  LayoutDashboard, 
  BarChart3, 
  BookOpen, 
  UserCircle,
  LogOut,
  Bell
} from 'lucide-react';
import { motion } from 'framer-motion';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-primary-500/30">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 rounded-full blur-[120px]"></div>
      </div>

      <nav className="border-b border-white/5 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary-400 to-indigo-500 p-2 rounded-xl">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Fluency<span className="text-primary-400">AI</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <NavItem to="/" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
            <NavItem to="/analytics" icon={<BarChart3 className="w-4 h-4" />} label="Analytics" />
            <NavItem to="/resources" icon={<BookOpen className="w-4 h-4" />} label="Resources" />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all">
              <Bell className="w-5 h-5" />
            </button>
            <div className="h-8 w-px bg-slate-800 mx-2 hidden sm:block"></div>
            <NavLink to="/login" className="hidden sm:flex items-center gap-3 pl-2 pr-4 py-2 rounded-xl hover:bg-slate-900 transition-all border border-transparent hover:border-slate-800 group">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 group-hover:bg-primary-600 group-hover:text-white transition-all">
                JD
              </div>
              <span className="text-sm font-medium text-slate-300">Sign In</span>
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-white/5 mt-20 bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <Activity className="w-5 h-5 text-primary-400" />
              <span className="font-bold tracking-tight">FluencyAI</span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs">
              Empowering individuals and clinicians with intelligent speech diagnostics and real-time insights.
            </p>
          </div>
          <div className="flex gap-12">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Platform</h4>
              <ul className="space-y-2 text-xs text-slate-500">
                <li><a href="#" className="hover:text-white">Analysis</a></li>
                <li><a href="#" className="hover:text-white">API Docs</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Legal</h4>
              <ul className="space-y-2 text-xs text-slate-500">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Biometrics</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-white/5 text-[10px] text-slate-600 flex justify-between">
           <p>© 2026 FluencyAI Inc. All rights reserved.</p>
           <p>v1.0.4-beta</p>
        </div>
      </footer>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex items-center gap-2 text-sm font-medium transition-all ${
        isActive ? 'text-primary-400' : 'text-slate-400 hover:text-white'
      }`
    }
  >
    {({ isActive }) => (
      <>
        {icon}
        {label}
        {isActive && (
          <motion.div 
            layoutId="nav-pill" 
            className="absolute -bottom-7 left-0 right-0 h-1 bg-primary-500 rounded-t-full"
          />
        )}
      </>
    )}
  </NavLink>
);

export default Layout;

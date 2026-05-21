import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthScreen } from './components/AuthScreen';
import { BlogDashboard } from './components/BlogDashboard';
import { LogOut, User as UserIcon, LayoutDashboard } from 'lucide-react';

function DashboardContent() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Navbar Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <LayoutDashboard className="text-emerald-400" />
          <span>DevPortal <span className="text-emerald-400">CMS</span></span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300">
            <UserIcon size={14} className="text-emerald-400" />
            <span className="font-medium">{user?.name} ({user?.role})</span>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs font-semibold text-red-400 hover:bg-red-500/20 transition-colors"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Main Workspace Mount */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <BlogDashboard />
      </main>
    </div>
  );
}

function App() {
  const { user } = useAuth();
  return user ? <DashboardContent /> : <AuthScreen />;
}

export default function RootApp() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
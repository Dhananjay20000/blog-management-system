import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LogIn, UserPlus, Lock, Mail, User as UserIcon, ShieldAlert } from 'lucide-react';

export const AuthScreen: React.FC = () => {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Author' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // Core Login request mapping
        const res = await axios.post('/auth/login', {
          email: formData.email,
          password: formData.password
        });
        if (res.data.success) {
          login(res.data.token, res.data.user);
        }
      } else {
        // Registration request mapping
        const res = await axios.post('/auth/register', formData);
        if (res.data.success) {
          setSuccess('Account created successfully! Switching to login...');
          setTimeout(() => {
            setIsLogin(true);
            setSuccess('');
          }, 2000);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went sideways. Try again.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white">
            {isLogin ? 'Welcome Back' : 'Create Publisher Account'}
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            {isLogin ? "Need a slot on the team?" : "Already have access permissions?"}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {isLogin ? 'Sign up here' : 'Log in here'}
            </button>
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
            <ShieldAlert size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3 text-sm rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            {success}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            {!isLogin && (
              <div>
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Full Name</label>
                <div className="relative mt-1">
                  <UserIcon className="absolute left-3 top-3.5 text-slate-500" size={18} />
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Dhananjay"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Email Address</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-3.5 text-slate-500" size={18} />
                <input
                  type="email"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="dhananjay@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Password</label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3.5 text-slate-500" size={18} />
                <input
                  type="password"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">System Role Tier</label>
                <select
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="Author">Author (Create / Edit own blogs)</option>
                  <option value="Editor">Editor (Full Review Access)</option>
                  <option value="Viewer/User">Viewer/User (Read-only space)</option>
                </select>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="group relative flex w-full justify-center rounded-xl bg-emerald-500 px-3 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 focus:outline-none transition-colors items-center gap-2"
          >
            {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
            {isLogin ? 'Sign In' : 'Register Tier'}
          </button>
        </form>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'motion/react';
import { Sparkles, Eye, EyeOff, KeyRound, Mail, ArrowRight } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // Get the redirect path
  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email address format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        showToast('Successfully signed in. Welcome back!', 'success');
        navigate(from, { replace: true });
      } else {
        showToast(result.message || 'Authentication failed', 'error');
      }
    } catch (err) {
      showToast('An unexpected error occurred during login.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('admin@dashboard.com');
    setPassword('password123');
    showToast('Demo administrator credentials filled!', 'info');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4 relative overflow-hidden" id="login-viewport">
      
      {/* Visual background lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-zinc-200/40 dark:bg-zinc-900/40 rounded-full blur-3xl -translate-y-1/2 select-none pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-zinc-200/35 dark:bg-zinc-900/30 rounded-full blur-3xl translate-y-1/2 select-none pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full"
      >
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-8 sticky z-10">
          
          {/* Logo Heading */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-950 font-black text-xl shadow-md mb-4">
              Δ
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Welcome back</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Enter your administration details below to monitor stats
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  className={`w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border ${
                    errors.email ? 'border-rose-500 focus:ring-rose-200' : 'border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700'
                  } text-sm px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100`}
                  placeholder="name@company.com"
                  id="login-email-input"
                />
              </div>
              {errors.email && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Password
                </label>
                <a
                  href="#forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Contact enterprise admin to reset credentials', 'info');
                  }}
                  className="text-xs text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-200 transition-colors"
                >
                  Forgot your password?
                </a>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: undefined });
                  }}
                  className={`w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border ${
                    errors.password ? 'border-rose-500 focus:ring-rose-200' : 'border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700'
                  } text-sm px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100`}
                  placeholder="••••••••"
                  id="login-password-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-650 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{errors.password}</p>
              )}
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold px-4 py-3 rounded-xl hover:bg-zinc-855 dark:hover:bg-zinc-200 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              id="login-submit-button"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-zinc-950/35 dark:border-t-zinc-950 rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Create Account Link */}
          <div className="mt-6 text-center text-sm border-t border-zinc-100 dark:border-zinc-800 pt-5">
            <span className="text-zinc-400">First time here? </span>
            <Link
              to="/register"
              className="font-bold text-zinc-950 dark:text-white hover:underline whitespace-nowrap"
              id="goto-register-link"
            >
              Request Access / Sign Up
            </Link>
          </div>

          {/* Quick Demo Assist Button */}
          <div className="mt-5 p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-1.50 dark:border-zinc-850 rounded-xl flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5 animate-pulse" />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-250">Console Demo Sandbox Mode</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5 mb-2 leading-relaxed">
                Skip registration and auto-fill credentials: <span className="font-mono bg-zinc-150 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-0.5 rounded text-zinc-600 dark:text-zinc-300">admin@dashboard.com</span> / <span className="font-mono bg-zinc-150 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-1 rounded text-zinc-600 dark:text-zinc-300">password123</span>
              </p>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="text-[11px] font-semibold text-zinc-950 dark:text-white border-b-2 border-zinc-300 dark:border-zinc-700 hover:border-zinc-950 transition-all cursor-pointer"
                id="demo-credentials-filler"
              >
                Autofill Credentials
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'motion/react';
import { UserPlus, Mail, KeyRound, User, ArrowLeft, ShieldCheck } from 'lucide-react';

export const Register: React.FC = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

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

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await register(name, email, password);
      if (result.success) {
        showToast('Account registered successfully! Please sign in.', 'success');
        navigate('/login');
      } else {
        showToast(result.message || 'Registration failed', 'error');
      }
    } catch (err) {
      showToast('An unexpected error occurred during registration.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4 relative overflow-hidden" id="register-viewport">
      
      {/* Blurred decorative ambient lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-zinc-200/40 dark:bg-zinc-900/40 rounded-full blur-3xl -translate-y-1/2 select-none pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-zinc-200/35 dark:bg-zinc-900/30 rounded-full blur-3xl translate-y-1/2 select-none pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full"
      >
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-8 relative z-10">
          
          {/* Back button to Login */}
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors mb-6 font-medium group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to sign in</span>
          </Link>

          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Request Sandbox Account</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Add custom credentials into the mock LocalStorage registry
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name input */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  className={`w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border ${
                    errors.name ? 'border-rose-500 focus:ring-rose-200' : 'border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700'
                  } text-sm px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100`}
                  placeholder="Johnathan Doe"
                  id="register-name-input"
                />
              </div>
              {errors.name && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{errors.name}</p>
              )}
            </div>

            {/* Email field */}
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
                  placeholder="john@example.com"
                  id="register-email-input"
                />
              </div>
              {errors.email && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password input */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Choose Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: undefined });
                  }}
                  className={`w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border ${
                    errors.password ? 'border-rose-500 focus:ring-rose-200' : 'border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700'
                  } text-sm px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100`}
                  placeholder="••••••••"
                  id="register-password-input"
                />
              </div>
              {errors.password && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password input */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined });
                  }}
                  className={`w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border ${
                    errors.confirmPassword ? 'border-rose-500 focus:ring-rose-200' : 'border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700'
                  } text-sm px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100`}
                  placeholder="••••••••"
                  id="register-confirm-password-input"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold px-4 py-3 rounded-xl hover:bg-zinc-855 dark:hover:bg-zinc-200 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              id="register-submit-button"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-zinc-950/35 dark:border-t-zinc-950 rounded-full animate-spin"></div>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </form>

          {/* Policy disclaimer */}
          <div className="mt-5 p-3.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-xl flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
            <p className="text-[10px] text-zinc-400 leading-normal">
              By creating an account, you agree to store mock user logs in your browser Session storage keys. No external servers are contacted.
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

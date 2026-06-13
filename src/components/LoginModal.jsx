import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogIn, Loader2, AlertCircle } from 'lucide-react';
import { loginAdmin, closeLoginModal } from '../store/authSlice';

const LoginModal = () => {
  const dispatch = useDispatch();
  const { isLoginModalOpen, loading, error } = useSelector((s) => s.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!isLoginModalOpen) {
      setUsername('');
      setPassword('');
    }
  }, [isLoginModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) return;
    dispatch(loginAdmin({ username, password }));
  };

  return (
    <AnimatePresence>
      {isLoginModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) dispatch(closeLoginModal()); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-sm rounded-2xl border border-[#2a2a3d] p-8"
            style={{ backgroundColor: '#161618' }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-semibold text-white">Admin Login</h2>
                <p className="text-xs text-[#6b6880] mt-1">Sign in to write and manage posts</p>
              </div>
              <button
                onClick={() => dispatch(closeLoginModal())}
                className="p-2 rounded-lg hover:bg-[#252529] text-[#6b6880] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[#8b88a0] uppercase tracking-wider">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  autoComplete="username"
                  className="bg-[#0c0c0e] border border-[#2a2a3d] rounded-xl px-4 py-3 text-sm text-white placeholder-[#4a4a5a] focus:outline-none focus:border-[#14b8a6] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[#8b88a0] uppercase tracking-wider">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="bg-[#0c0c0e] border border-[#2a2a3d] rounded-xl px-4 py-3 text-sm text-white placeholder-[#4a4a5a] focus:outline-none focus:border-[#14b8a6] transition-colors"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                  <AlertCircle size={15} />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !username || !password}
                className="btn-primary mt-2 rounded-xl py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;

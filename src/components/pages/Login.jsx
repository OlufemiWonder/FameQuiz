import {motion} from "framer-motion";
import {Mail, Lock, ArrowRight, Loader2, AlertCircle} from "lucide-react";
import {Link, useNavigate} from "react-router-dom";
import {Trophy} from "lucide-react";
import {useState} from "react";
import {supabase} from "../../lib/supabaseClient";

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const {error: authError} = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      navigate("/home");
    } catch (err) {
      setError(err.message || "Invalid login credentials");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col items-center justify-center p-6 selection:bg-brand-primary/30 antialiased text-slate-900">
      {/* Header Logo */}
      <header className="fixed top-0 left-0 right-0 h-16 px-6 flex items-center bg-white/50 backdrop-blur-md border-b border-black/5">
        <div className="flex items-center gap-2">
          <Trophy className="text-brand-primary" size={18} />
          <span className="text-sm font-bold tracking-tight text-slate-900 uppercase tracking-widest">
            FameQuiz
          </span>
        </div>
      </header>

      <motion.div
        initial={{opacity: 0, scale: 0.98}}
        animate={{opacity: 1, scale: 1}}
        transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
        className="w-full max-w-md bg-brand-card border border-white/5 rounded-fame-xl p-10 md:p-12 shadow-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2 text-balance">
            Account Access
          </h1>
          <p className="text-brand-muted font-medium text-sm text-balance">
            Log in to continue your examination preparation.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          {error && (
            <motion.div
              initial={{opacity: 0, height: 0}}
              animate={{opacity: 1, height: "auto"}}
              className="bg-red-50 border border-red-100 p-3 rounded-fame-md flex items-center gap-3 text-red-600 text-xs font-bold mb-4"
            >
              <AlertCircle size={16} />
              {error}
            </motion.div>
          )}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-brand-muted px-1 uppercase tracking-widest">
              Email Address
            </label>
            <div className="relative group">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
                size={16}
              />
              <input
                type="email"
                placeholder="email@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/50 border border-black/5 rounded-fame-md py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/30 transition-all font-medium text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                Password
              </label>
              <a
                href="#"
                className="text-[10px] font-bold text-brand-primary/60 hover:text-brand-primary transition-colors"
              >
                Reset Password
              </a>
            </div>
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
                size={16}
              />
              <input
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/50 border border-black/5 rounded-fame-md py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/30 transition-all font-medium text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100 transition-all text-base flex items-center justify-center gap-2 mt-4 shadow-lg shadow-brand-primary/10"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                Sign In <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <p className="text-center mt-10 text-sm font-bold text-brand-muted">
          New to FameQuiz?{" "}
          <Link
            to="/signup"
            className="text-brand-primary hover:underline ml-1"
          >
            Create Account
          </Link>
        </p>
      </motion.div>

      <footer className="mt-16 text-center">
        <p className="text-[9px] font-bold text-brand-muted/20 uppercase tracking-[0.2em]">
          © 2026 FameQuiz. Unified Examination Platform.
        </p>
      </footer>
    </div>
  );
}

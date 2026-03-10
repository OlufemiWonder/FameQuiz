import {useState} from "react";
import {motion} from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {Link, useNavigate} from "react-router-dom";
import {Trophy} from "lucide-react";
import {supabase} from "../../lib/supabaseClient";

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedClass, setSelectedClass] = useState("SS1");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const {data, error: authError} = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            class_level: selectedClass,
            xp: 0,
          },
        },
      });

      if (authError) throw authError;

      // Profile is now automatically created by a Database Trigger!
      // No need for manual insertion here.

      navigate("/home");
    } catch (err) {
      setError(err.message || "An error occurred during signup");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col items-center justify-center p-6 selection:bg-brand-primary/30 antialiased">
      {/* Header Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center shadow-lg shadow-brand-primary/10">
          <Trophy className="text-white fill-white" size={18} />
        </div>
        <span className="text-sm font-bold tracking-tight text-slate-900 uppercase tracking-widest">
          FameQuiz
        </span>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-2 text-balance">
          Create Account
        </h1>
        <p className="text-brand-muted font-medium text-sm text-balance">
          Join the platform dedicated to academic excellence.
        </p>
      </div>

      <motion.div
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
        className="w-full max-w-xl bg-brand-card border border-white/5 rounded-fame-xl p-8 md:p-12 shadow-2xl relative z-10"
      >
        <form className="space-y-6" onSubmit={handleSignup}>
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
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-brand-muted px-1 uppercase tracking-widest">
              Full Name
            </label>
            <div className="relative group">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
                size={16}
              />
              <input
                type="text"
                placeholder="Enter your full name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-white/50 border border-black/5 rounded-fame-md py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/30 transition-all font-medium text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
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
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/50 border border-black/5 rounded-fame-md py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/30 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Class Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-brand-muted px-1 uppercase tracking-widest">
                Current Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["SS1", "SS2", "SS3"].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setSelectedClass(cls)}
                    className={`py-2.5 rounded-fame-sm text-[11px] font-bold transition-all border ${
                      selectedClass === cls
                        ? "bg-brand-primary/10 border-brand-primary text-brand-primary shadow-sm"
                        : "bg-brand-surface border-white/5 text-brand-muted hover:border-white/10"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Password */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-brand-muted px-1 uppercase tracking-widest">
                Password
              </label>
              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
                  size={16}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/50 border border-black/5 rounded-fame-md py-3 pl-12 pr-12 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/30 transition-all font-medium text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted hover:text-slate-900 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-brand-muted px-1 uppercase tracking-widest">
                Confirm
              </label>
              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
                  size={16}
                />
                <input
                  type="password"
                  placeholder="Repeat password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white/50 border border-black/5 rounded-fame-md py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary/30 transition-all font-medium text-sm"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100 transition-all text-base mt-2 shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              "Complete Registration"
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-brand-muted font-bold text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </motion.div>
      <footer className="mt-12 text-center">
        <p className="text-[9px] font-bold text-brand-muted/20 uppercase tracking-widest leading-loose">
          By registering, you agree to our Terms of Service.
        </p>
        <p className="text-[9px] font-bold text-brand-muted/10 uppercase tracking-[0.2em] mt-4">
          © 2026 FameQuiz.
        </p>
      </footer>
    </div>
  );
}

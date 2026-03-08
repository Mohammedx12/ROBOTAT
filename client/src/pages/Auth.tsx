import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Mail, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [, setLocation] = useLocation();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful authentication and redirect to dashboard
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 hero-gradient">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card rounded-3xl p-8 border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">
            {isLogin ? "Welcome Back" : "Join ROBOTAT"}
          </h1>
          <p className="text-muted-foreground">
            {isLogin ? "Log in to manage your fleet." : "Start your autonomous journey."}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none focus:border-primary transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                type="email" 
                placeholder="john@company.com"
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>

          <button className="w-full py-4 rounded-xl bg-primary text-white font-bold shadow-[0_0_15px_rgba(200,111,216,0.3)] hover:shadow-[0_0_25px_rgba(200,111,216,0.5)] transition-all flex items-center justify-center gap-2">
            {isLogin ? "Sign In" : "Create Account"} <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

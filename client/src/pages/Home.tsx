import { motion } from "framer-motion";
import { ArrowRight, Activity, Map, Clock } from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";
import { Link } from "wouter";

import heroImg from "@assets/06_1772321886237.png";

export default function Home() {
  const { openModal } = useDemoModal();

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-0 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center py-12 lg:py-24 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen Autonomy is Here
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-glow">
              Automate the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Agriculture</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              ROBOTAT by NASL delivers cutting-edge autonomous farming fleets. Increase yields, reduce costs, and manage your entire operation from our centralized Command Center.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={openModal}
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-[0_0_20px_rgba(200,111,216,0.4)] hover:shadow-[0_0_30px_rgba(200,111,216,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Book a Demo <ArrowRight className="w-5 h-5" />
              </button>
              <Link 
                href="/fleet"
                className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
              >
                Products
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full" />
            <div className="relative glass-card rounded-2xl p-2 overflow-hidden border border-white/10 group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-transparent to-transparent z-10" />
              <img 
                src={heroImg} 
                alt="Autonomous Agricultural Robot" 
                className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>

        {/* Live Metrics Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-24"
        >
          {[
            { label: "Active Units Deployed", value: "247+", icon: Activity, color: "text-primary" },
            { label: "Acres Managed", value: "1.2M", icon: Map, color: "text-blue-400" },
            { label: "Fleet Uptime", value: "99.9%", icon: Clock, color: "text-green-400" }
          ].map((metric, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 flex items-center gap-6 hover:bg-white/5 transition-colors">
              <div className={`p-4 rounded-xl bg-white/5 ${metric.color}`}>
                <metric.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

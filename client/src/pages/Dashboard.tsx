import { motion } from "framer-motion";
import { LayoutDashboard, Settings, History, Tractor, Bell, LogOut, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const stats = [
    { label: "Active Robots", value: "2", icon: Tractor, color: "text-primary" },
    { label: "Hours Operated", value: "124h", icon: History, color: "text-blue-400" },
    { label: "Upcoming Maintenance", value: "3 days", icon: Bell, color: "text-yellow-500" },
  ];

  const recentServices = [
    { id: 1, service: "Cutting Grass", status: "Completed", date: "Oct 24, 2025" },
    { id: 2, service: "Spraying Fertilizer", status: "In Progress", date: "Oct 26, 2025" },
    { id: 3, service: "Cultivation", status: "Scheduled", date: "Oct 28, 2025" },
  ];

  return (
    <div className="min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Customer Dashboard</h1>
            <p className="text-muted-foreground">Manage your autonomous operations and view service results.</p>
          </div>
          <Link href="/auth">
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
              <LogOut className="w-5 h-5" /> Sign Out
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-3xl border border-white/10"
            >
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-primary" /> Recent Service Results
            </h2>
            <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-sm font-semibold">Service</th>
                      <th className="px-6 py-4 text-sm font-semibold">Status</th>
                      <th className="px-6 py-4 text-sm font-semibold">Date</th>
                      <th className="px-6 py-4 text-sm font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {recentServices.map((service) => (
                      <tr key={service.id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-4 font-medium">{service.service}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            service.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                            service.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {service.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{service.date}</td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-primary hover:underline text-sm font-bold inline-flex items-center gap-1">
                            Report <ChevronRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Settings className="w-6 h-6 text-primary" /> Quick Actions
            </h2>
            <div className="space-y-4">
              <Link href="/services">
                <button className="w-full p-6 rounded-3xl bg-primary text-white font-bold text-left shadow-lg hover:scale-[1.02] transition-all flex justify-between items-center">
                  Request New Service <ChevronRight className="w-5 h-5" />
                </button>
              </Link>
              <button className="w-full p-6 rounded-3xl bg-white/5 border border-white/10 text-foreground font-bold text-left hover:bg-white/10 transition-all flex justify-between items-center">
                Download Full History <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

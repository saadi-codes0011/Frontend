import { motion } from "framer-motion"
import {
  LayoutDashboard,
  UserCheck,
  ClipboardList,
  Wallet,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck
} from "lucide-react"

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Attendance", icon: UserCheck },
  { name: "Assignment", icon: ClipboardList },
  { name: "Payroll", icon: Wallet },
  { name: "Reports", icon: BarChart3 }
]

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen bg-slate-900 text-slate-300">

      {/* ================= LOGO ================= */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-800">
        <ShieldCheck className="w-8 h-8 text-blue-500" />
        <span className="text-xl font-bold text-white">
          SmartPay
        </span>
      </div>

      {/* ================= NAVIGATION ================= */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ x: 4 }}
              className={`
                group flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer
                transition-all
                ${item.active
                  ? "bg-slate-800 border-l-4 border-blue-500 text-white"
                  : "hover:bg-slate-800/60"}
              `}
            >
              <Icon
                className={`
                  w-5 h-5
                  ${item.active
                    ? "text-blue-400"
                    : "text-slate-400 group-hover:text-blue-400"}
                `}
              />
              <span className="font-medium">
                {item.name}
              </span>
            </motion.div>
          )
        })}
      </nav>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="px-4 py-4 border-t border-slate-800 space-y-2">

        {/* Settings */}
        <motion.div
          whileHover={{ x: 4 }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg
                     hover:bg-slate-800/60 cursor-pointer transition"
        >
          <Settings className="w-5 h-5 text-slate-400" />
          <span className="font-medium">Settings</span>
        </motion.div>

        {/* Logout */}
        <motion.div
          whileHover={{ x: 4 }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg
                     hover:bg-red-500/10 cursor-pointer transition text-red-400"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </motion.div>

        {/* ================= USER PROFILE ================= */}
        <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-800">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
            A
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">
              Admin
            </p>
            <p className="text-xs text-slate-400">
              System Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

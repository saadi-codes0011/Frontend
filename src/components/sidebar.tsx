import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard, Users, BarChart3, Wallet, UserCheck,
  Settings, LogOut, ChevronLeft, Menu, X
} from "lucide-react"
import { useNavigate, useLocation } from "react-router"

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, section: "MAIN", path: "/dashboard" },
    { label: "Students", icon: Users, section: "MAIN", path: "/employees" },
    { label: "Academic", icon: BarChart3, section: "ANALYTICS", path: "/Academic" },
    { label: "Fees Management", icon: Wallet, section: "ANALYTICS", path: "/payroll" },
    { label: "Attendance", icon: UserCheck, section: "PERFORMANCE", path: "/attendance" },
    { label: "Settings", icon: Settings, section: "SYSTEM", path: "/settings" },
  ]

  const SidebarContent = (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      <div className="h-20 flex items-center px-6 mb-4 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div 
            className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-700 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0 font-bold text-xl cursor-pointer" 
            onClick={() => { navigate("/"); setMobileOpen(false); }}
          >
            S
          </div>
          {(!collapsed || mobileOpen) && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-blue-900 font-extrabold text-xl tracking-tight">
              SmartPay
            </motion.span>
          )}
        </div>
        {mobileOpen && (
          <button className="lg:hidden ml-auto p-2 text-slate-400" onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </button>
        )}
      </div>

      <div className="flex-1 px-4 space-y-7 overflow-y-auto custom-scrollbar">
        {["MAIN", "ANALYTICS", "PERFORMANCE", "SYSTEM"].map((section) => (
          <div key={section} className="space-y-1">
            {(!collapsed || mobileOpen) && (
              <p className="text-[10px] font-black text-slate-400 tracking-[2px] ml-4 mb-2 uppercase">{section}</p>
            )}
            {menuItems.filter(i => i.section === section).map((item) => {
              const isActive = location.pathname === item.path
              return (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { navigate(item.path); setMobileOpen(false); }}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-300
                    ${isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"}
                  `}
                >
                  <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                  {(!collapsed || mobileOpen) && <span className="font-bold text-sm tracking-tight">{item.label}</span>}
                </motion.div>
              )
            })}
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-slate-100 bg-slate-50/50 shrink-0">
        <div className={`flex items-center gap-3 ${(collapsed && !mobileOpen) ? 'justify-center' : 'px-2'}`}>
          <img src="https://i.pravatar.cc/100?img=12" className="h-10 w-10 rounded-xl shadow-sm border-2 border-white" alt="Saad" />
          {(!collapsed || mobileOpen) && (
            <div className="flex-1 min-w-0">
              <p className="text-slate-900 text-[13px] font-black truncate leading-none">Saad Admin</p>
              <p className="text-blue-600 text-[10px] font-bold mt-1">Premium User</p>
            </div>
          )}
          {(!collapsed || mobileOpen) && (
            <motion.button 
              whileHover={{ scale: 1.1, backgroundColor: '#fee2e2' }}
              className="p-2.5 text-slate-400 hover:text-red-600 rounded-xl bg-white border border-slate-100 shadow-sm transition-all"
              onClick={() => navigate("/login")}
            >
              <LogOut size={18} strokeWidth={2.5} />
            </motion.button>
          )}
        </div>
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="hidden lg:flex mt-4 w-full py-2 items-center justify-center text-slate-400 hover:text-blue-600 pt-2 border-t border-slate-100"
        >
          <ChevronLeft className={`transition-transform duration-500 ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>
  )

  return (
    <>
      <div className="lg:hidden fixed top-5 left-5 z-[60]">
        <button 
          onClick={() => setMobileOpen(true)} 
          className="p-3 bg-white shadow-xl shadow-blue-100/50 rounded-2xl text-blue-600 border border-slate-100 active:scale-90 transition-transform"
        >
          <Menu size={24} strokeWidth={2.5} />
        </button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[70] lg:hidden"
          />
        )}
      </AnimatePresence>
      <motion.aside
        initial={false}
        animate={{ 
          width: mobileOpen ? 280 : (collapsed ? 85 : 280),
          x: (typeof window !== 'undefined' && window.innerWidth < 1024 && !mobileOpen) ? -280 : 0
        }}
        className={`h-screen bg-white border-r border-slate-200 flex flex-col fixed lg:sticky left-0 top-0 z-[80] lg:z-50 shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] 
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} transition-transform lg:transition-none`}
      >
        {SidebarContent}
      </motion.aside>
    </>
  )
}
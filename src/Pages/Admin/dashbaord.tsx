import { motion } from "framer-motion"
import {
  Users,
  GraduationCap,
  BookOpen,
  Banknote,
  Search,
  Download,
} from "lucide-react"

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 flex items-center gap-2">
            Institute Overview
            <span className="h-2 w-2 rounded-full bg-blue-600" />
          </h1>
          <p className="text-slate-500 mt-1">
            Coaching institute performance snapshot
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              placeholder="Search students..."
              className="pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl shadow-sm transition">
            New Admission
          </button>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10"
      >
        {[
          {
            label: "Total Students",
            value: "1,240",
            icon: Users,
            color: "text-blue-600 bg-blue-100",
          },
          {
            label: "Active Teachers",
            value: "38",
            icon: GraduationCap,
            color: "text-emerald-600 bg-emerald-100",
          },
          {
            label: "Ongoing Batches",
            value: "12",
            icon: BookOpen,
            color: "text-orange-600 bg-orange-100",
          },
          {
            label: "Total Revenue",
            value: "PKR 2.8M",
            icon: Banknote,
            color: "text-violet-600 bg-violet-100",
          },
        ].map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={index}
              whileHover={{ y: -6 }}
              className="bg-white border border-slate-200 rounded-[28px] p-6 transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">{card.label}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    {card.value}
                  </h3>
                </div>
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${card.color}`}>
                  <Icon />
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-2 bg-white border border-slate-200 rounded-[28px] overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Fee Payments
            </h2>
          </div>

          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-left px-6 py-4">Student</th>
                <th className="text-left px-6 py-4">Course</th>
                <th className="text-left px-6 py-4">Status</th>
                <th className="text-right px-6 py-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  name: "Ali Raza",
                  course: "Web Development",
                  status: "Paid",
                  amount: "PKR 15,000",
                },
                {
                  name: "Ayesha Khan",
                  course: "Graphic Design",
                  status: "Pending",
                  amount: "PKR 12,000",
                },
                {
                  name: "Usman Ahmed",
                  course: "Python",
                  status: "Paid",
                  amount: "PKR 18,000",
                },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-100 hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {row.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {row.course}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium
                      ${
                        row.status === "Paid"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-slate-900">
                    {row.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[32px] p-6 text-white flex flex-col justify-between"
        >
          <div>
            <p className="text-blue-100 text-sm">Collection Summary</p>
            <h3 className="text-3xl font-bold mt-2">
              PKR 2,845,000
            </h3>
            <p className="text-blue-200 text-sm mt-1">
              Total fees collected this month
            </p>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 px-4 py-3 rounded-xl transition">
            <Download size={18} />
            Download Reports
          </button>
        </motion.div>
      </div>
    </main>
  )
}

import React from "react"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  FileText,
  Wallet,
  BadgeDollarSign,
  Eye,
} from "lucide-react"

interface FeeRecord {
  id: number
  student: string
  course: string
  month: string
  dueDate: string
  amount: number
  status: "Paid" | "Pending"
}

const feeData: FeeRecord[] = [
  {
    id: 1,
    student: "Ali Khan",
    course: "Web Development - Batch 1",
    month: "January",
    dueDate: "10 Jan 2025",
    amount: 15000,
    status: "Paid",
  },
  {
    id: 2,
    student: "Sara Ahmed",
    course: "UI/UX Design - Batch 3",
    month: "January",
    dueDate: "10 Jan 2025",
    amount: 12000,
    status: "Pending",
  },
  {
    id: 3,
    student: "Hassan Raza",
    course: "AI & ML - Batch 2",
    month: "January",
    dueDate: "10 Jan 2025",
    amount: 18000,
    status: "Paid",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const FeeManagement: React.FC = () => {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="min-h-screen bg-slate-50 p-6"
    >
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <h1 className="text-3xl font-semibold text-slate-800">
            Fee Management
          </h1>

          <div className="flex gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-[24px] shadow-md transition">
              Generate Voucher
            </button>
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2 rounded-[24px] shadow-md transition">
              Bulk Update Status
            </button>
          </div>
        </motion.div>

        {/* Financial Overview */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Total Expected */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Total Expected</p>
                <h2 className="text-2xl font-bold text-blue-600 mt-2">
                  PKR 450,000
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  +8% compared to last month
                </p>
              </div>
              <Wallet className="text-blue-600" />
            </div>
          </div>

          {/* Total Collected */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Total Collected</p>
                <h2 className="text-2xl font-bold text-emerald-600 mt-2">
                  PKR 320,000
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  +5% compared to last month
                </p>
              </div>
              <BadgeDollarSign className="text-emerald-600" />
            </div>
          </div>

          {/* Pending */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">Pending / Outstanding</p>
                <h2 className="text-2xl font-bold text-amber-600 mt-2">
                  PKR 130,000
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  -2% compared to last month
                </p>
              </div>
              <FileText className="text-amber-600" />
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 md:items-center md:justify-between"
        >
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-4 top-3 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by student name..."
              className="w-full pl-10 pr-4 py-2 rounded-[24px] bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-3">
            <select className="px-4 py-2 rounded-[24px] bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>All Status</option>
              <option>Paid</option>
              <option>Pending</option>
            </select>

            <select className="px-4 py-2 rounded-[24px] bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>All Batches</option>
              <option>Batch 1</option>
              <option>Batch 2</option>
            </select>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-x-auto"
        >
          <table className="min-w-[800px] w-full text-left">
            <thead className="border-b border-slate-200 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Month</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Receipt</th>
              </tr>
            </thead>

            <tbody>
              {feeData.map((fee) => (
                <tr
                  key={fee.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {fee.student}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {fee.course}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {fee.month}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {fee.dueDate}
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800">
                    PKR {fee.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium ${
                        fee.status === "Paid"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {fee.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 rounded-lg hover:bg-slate-100 transition">
                      <Eye size={18} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

      </div>
    </motion.div>
  )
}

export default FeeManagement
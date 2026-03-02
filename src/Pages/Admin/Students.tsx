import React, { useState } from "react" 
import { motion } from "framer-motion"
import { Search, Plus, MoreVertical } from "lucide-react"
import AddStudentModal from "../../Pages/Admin/AddStudentModal" 
interface Student {
  id: number
  name: string
  rollNo: string
  cnic: string
  course: string
  feeStatus: "Paid" | "Pending"
  avatar: string
}
const students: Student[] = [
  {
    id: 1,
    name: "Ali Khan",
    rollNo: "WD-101",
    cnic: "35202-1234567-1",
    course: "Web Development - Batch 1",
    feeStatus: "Paid",
    avatar: "https://i.pravatar.cc/100?img=1",
  },
  {
    id: 2,
    name: "Sara Ahmed",
    rollNo: "UI-202",
    cnic: "35202-9876543-2",
    course: "UI/UX Design - Batch 3",
    feeStatus: "Pending",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
  {
    id: 3,
    name: "Hassan Raza",
    rollNo: "AI-303",
    cnic: "35202-4567891-3",
    course: "AI & ML - Batch 2",
    feeStatus: "Paid",
    avatar: "https://i.pravatar.cc/100?img=8",
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const rowVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const StudentDirectory: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-3 md:p-8 pt-24 md:pt-8">
      <div className="max-w-7xl mx-auto bg-white rounded-[24px] md:rounded-[32px] shadow-sm border border-slate-200 p-4 md:p-8">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              Student Directory
            </h1>
            <p className="text-slate-500 mt-1 text-sm font-medium">
              Total Students: {students.length}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search students..."
                className="w-full sm:w-64 pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl shadow-lg shadow-blue-100 font-bold text-sm transition-transform active:scale-95"
            >
              <Plus size={18} />
              Add New Student
            </button>
          </div>
        </div>
        <div className="relative border border-slate-100 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <motion.table
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="w-full border-collapse min-w-[800px]"
            >
              <thead>
                <tr className="text-left text-slate-400 text-[11px] uppercase tracking-widest bg-slate-50/50">
                  <th className="px-6 py-4 font-black">Profile</th>
                  <th className="px-6 py-4 font-black">CNIC</th>
                  <th className="px-6 py-4 font-black">Course / Batch</th>
                  <th className="px-6 py-4 font-black">Fee Status</th>
                  <th className="px-6 py-4 font-black text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <motion.tr
                    key={student.id}
                    variants={rowVariants}
                    className="border-b border-slate-50 last:border-none hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <p className="font-bold text-slate-800 text-sm leading-tight">
                            {student.name}
                          </p>
                          <p className="text-[11px] text-slate-400 font-bold mt-0.5">
                            {student.rollNo}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-600 font-semibold text-[13px] whitespace-nowrap">
                      {student.cnic}
                    </td>
                    <td className="px-6 py-5 text-slate-500 text-[13px] whitespace-nowrap font-medium">
                      {student.course}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span
                        className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          student.feeStatus === "Paid"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}
                      >
                        {student.feeStatus}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right whitespace-nowrap">
                      <button className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-400 transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          </div>
        </div>
      </div>

      <AddStudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  )
}

export default StudentDirectory
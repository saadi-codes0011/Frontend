import React, { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle, XCircle, Clock } from "lucide-react"

interface Student {
  id: number
  name: string
  roll: string
  status: "Present" | "Absent" | "Leave" | null
}

const initialStudents: Student[] = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
  roll: `WD-${100 + i}`,
  status: null,
}))

const DailyAttendance: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [saving, setSaving] = useState(false)
  const today = new Date().toLocaleDateString()

  const updateStatus = (id: number, status: Student["status"]) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    )
  }

  const total = students.length
  const present = students.filter((s) => s.status === "Present").length
  const absent = students.filter((s) => s.status === "Absent").length

  const handleSubmit = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      alert("Attendance Submitted Successfully ✅")
    }, 1000)
  }

  const statusButton = (
    student: Student,
    label: "Present" | "Absent" | "Leave",
    color: string,
    icon: React.ReactNode
  ) => {
    const active = student.status === label

    return (
      <motion.button
        whileTap={{ scale: 0.9 }}
        animate={active ? { scale: 1.05 } : { scale: 1 }}
        onClick={() => updateStatus(student.id, label)}
        className={`min-w-[44px] min-h-[44px] px-4 rounded-xl flex items-center justify-center text-sm font-semibold transition ${
          active
            ? `${color} text-white shadow-md`
            : "bg-slate-100 text-slate-600"
        }`}
      >
        {icon}
      </motion.button>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 pb-32">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-2xl font-semibold text-slate-800">
            Daily Attendance
          </h1>

          <div className="flex gap-3 items-center">
            <span className="text-slate-500 text-sm">{today}</span>
            <select className="px-4 py-2 rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>Batch 1</option>
              <option>Batch 2</option>
            </select>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="border-b border-slate-200 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4 text-center">Attendance</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">
                      {student.name}
                    </p>
                    <p className="text-xs text-slate-500">{student.roll}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      {statusButton(
                        student,
                        "Present",
                        "bg-emerald-600",
                        <CheckCircle size={18} />
                      )}
                      {statusButton(
                        student,
                        "Absent",
                        "bg-red-600",
                        <XCircle size={18} />
                      )}
                      {statusButton(
                        student,
                        "Leave",
                        "bg-amber-500",
                        <Clock size={18} />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {students.map((student) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[24px] p-4 shadow-sm border border-slate-100"
            >
              <div className="mb-3">
                <p className="font-medium text-slate-800">
                  {student.name}
                </p>
                <p className="text-xs text-slate-500">{student.roll}</p>
              </div>

              <div className="flex justify-between gap-2">
                {statusButton(
                  student,
                  "Present",
                  "bg-emerald-600",
                  <CheckCircle size={18} />
                )}
                {statusButton(
                  student,
                  "Absent",
                  "bg-red-600",
                  <XCircle size={18} />
                )}
                {statusButton(
                  student,
                  "Leave",
                  "bg-amber-500",
                  <Clock size={18} />
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Sticky Stats Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-3">
          <div className="text-sm font-medium text-slate-700">
            Total: {total} | Present: {present} | Absent: {absent}
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            animate={saving ? { scale: [1, 1.05, 1] } : {}}
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-[20px] shadow-md transition text-sm font-semibold"
          >
            {saving ? "Submitting..." : "Submit Attendance"}
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default DailyAttendance
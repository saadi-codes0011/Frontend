import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  User,
  Hash,
  CreditCard,
  BookOpen,
  Loader2,
} from "lucide-react"

interface AddStudentModalProps {
  isOpen: boolean
  onClose: () => void
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      onClose()
    }, 1500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed z-50 inset-0 flex items-end sm:items-center justify-center p-4"
          >
            <div className="w-full sm:max-w-lg bg-white rounded-t-[28px] sm:rounded-[28px] shadow-2xl p-6 sm:p-8">

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-800">
                  Add New Student
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-slate-100 transition"
                >
                  <X size={20} className="text-slate-500" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Student Name */}
                <div className="relative">
                  <User className="absolute left-4 top-3.5 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="Student Name"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Roll Number */}
                <div className="relative">
                  <Hash className="absolute left-4 top-3.5 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="Roll Number"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* CNIC */}
                <div className="relative">
                  <CreditCard className="absolute left-4 top-3.5 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    pattern="[0-9]{5}-[0-9]{7}-[0-9]{1}"
                    placeholder="CNIC (35202-1234567-1)"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Course Dropdown */}
                <div className="relative">
                  <BookOpen className="absolute left-4 top-3.5 text-slate-400 w-4 h-4" />
                  <select
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                  >
                    <option value="">Select Course</option>
                    <option>Web Development - Batch 1</option>
                    <option>UI/UX Design - Batch 2</option>
                    <option>AI & ML - Batch 3</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-3 rounded-[24px] bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 rounded-[24px] bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2 transition disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Saving...
                      </>
                    ) : (
                      "Save Student"
                    )}
                  </button>
                </div>

              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default AddStudentModal
import React, { useState } from "react"
import { motion } from "framer-motion"
import { Search, Plus, Users, Clock } from "lucide-react"

interface Batch {
  id: number
  courseName: string
  batchCode: string
  instructor: string
  avatar: string
  timing: string
  days: string
  enrolled: number
  capacity: number
  progress: number // percentage
}

const batchData: Batch[] = [
  {
    id: 1,
    courseName: "Full Stack Web Development",
    batchCode: "B-05",
    instructor: "Saad Ahmed",
    avatar: "https://i.pravatar.cc/100?img=11",
    timing: "04:00 PM - 06:00 PM",
    days: "Mon-Wed-Fri",
    enrolled: 25,
    capacity: 30,
    progress: 65,
  },
  {
    id: 2,
    courseName: "UI/UX Design Masterclass",
    batchCode: "B-08",
    instructor: "Sara Khan",
    avatar: "https://i.pravatar.cc/100?img=5",
    timing: "02:00 PM - 04:00 PM",
    days: "Tue-Thu",
    enrolled: 18,
    capacity: 25,
    progress: 40,
  },
  {
    id: 3,
    courseName: "AI & Machine Learning",
    batchCode: "B-12",
    instructor: "Hassan Raza",
    avatar: "https://i.pravatar.cc/100?img=8",
    timing: "06:00 PM - 08:00 PM",
    days: "Mon-Thu",
    enrolled: 30,
    capacity: 30,
    progress: 80,
  },
]

const AcademicManagement: React.FC = () => {
  const [search, setSearch] = useState("")

  const filteredBatches = batchData.filter((batch) =>
    batch.courseName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-3xl font-semibold text-slate-800">
            Academic Management
          </h1>

          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-3 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-[24px] bg-white border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-[24px] shadow-md transition">
              <Plus size={18} />
              Create New Batch
            </button>
          </div>
        </div>

        {/* Grid */}
        {filteredBatches.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredBatches.map((batch) => (
              <motion.div
                key={batch.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[28px] border border-slate-100 shadow-sm p-6 flex flex-col justify-between"
              >
                {/* Top Section */}
                <div className="space-y-4">

                  {/* Course + Code */}
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800 truncate">
                      {batch.courseName}
                    </h2>
                    <p className="text-sm text-slate-500">
                      Batch Code: {batch.batchCode}
                    </p>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center gap-3">
                    <img
                      src={batch.avatar}
                      alt={batch.instructor}
                      className="w-10 h-10 rounded-full object-cover border"
                    />
                    <div>
                      <p className="text-sm font-medium text-slate-700">
                        {batch.instructor}
                      </p>
                      <p className="text-xs text-slate-400">
                        Instructor
                      </p>
                    </div>
                  </div>

                  {/* Timing */}
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock size={16} />
                    <span className="truncate">
                      {batch.timing} | {batch.days}
                    </span>
                  </div>

                  {/* Students */}
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users size={16} />
                    <span>
                      {batch.enrolled}/{batch.capacity} enrolled
                    </span>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Course Progress</span>
                      <span>{batch.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all"
                        style={{ width: `${batch.progress}%` }}
                      />
                    </div>
                  </div>

                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                  <button className="flex-1 py-2 rounded-[20px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm transition">
                    Edit
                  </button>
                  <button className="flex-1 py-2 rounded-[20px] bg-blue-600 hover:bg-blue-700 text-white text-sm transition">
                    Manage Students
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-[28px] border border-slate-100 shadow-sm p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-700">
              No batches found
            </h3>
            <p className="text-slate-500 mt-2 text-sm">
              Try adjusting your search or create a new batch.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default AcademicManagement
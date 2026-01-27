import { motion } from "framer-motion";
import { BarChart3, ShieldCheck, Users } from "lucide-react";
// Dono buttons ek hi file se import ho rahe hain
import { MyCustomButton, BackButton } from "../components/buttons";
import { useNavigate } from "react-router";

export function HomeView() {

  const navigate = useNavigate()

  const backbtn = () => {
    navigate("/")
  }
  return (
    <section className="bg-slate-50 py-20 min-h-screen">
      
      {/* Top Navigation Row */}
      <div className="container mx-auto px-6 mb-12 flex items-center relative">
        
        {/* BackButton component used here */}
        <BackButton onClick={backbtn} />

        {/* MyCustomButton centered perfectly */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <MyCustomButton text="Explore Dashboard" />
        </div>
      </div>

      <div className="container mx-auto px-6 grid gap-16 lg:grid-cols-2 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Smart Attendance & Payroll
          </h1>
          <p className="text-slate-600 mb-8 max-w-xl">
            A centralized workforce management system designed for accuracy, compliance, and growth.
          </p>

          <div className="flex flex-wrap gap-6">
            <Stat label="Employees Managed" value="10k+" />
            <Stat label="Accuracy" value="99.9%" />
            <Stat label="Certified" value="ISO" />
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-xl p-6"
        >
          <div className="h-64 bg-gradient-to-br from-blue-900 to-slate-700 rounded-lg flex items-center justify-center text-white font-bold">
            Dashboard Preview
          </div>
        </motion.div>
      </div>

      {/* Trusted Industries */}
      <div className="container mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 gap-6 text-center"
        >
          <Industry icon={Users} title="Education" />
          <Industry icon={ShieldCheck} title="Healthcare" />
          <Industry icon={BarChart3} title="Technology" />
        </motion.div>
      </div>
    </section>
  );
}

// Stats and Industry components remain same...
function Stat({ label, value }: any) {
  return (
    <div>
      <p className="text-2xl font-bold text-blue-900">{value}</p>
      <p className="text-sm text-slate-600">{label}</p>
    </div>
  );
}

function Industry({ icon: Icon, title }: any) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border border-slate-100">
      <Icon className="h-8 w-8 mx-auto text-blue-900 mb-3" />
      <p className="font-medium text-slate-800">{title}</p>
    </div>
  );
}
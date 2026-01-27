import { motion } from "framer-motion";
import { Fingerprint, Cpu, Shield, Smartphone } from "lucide-react";
// Reusable buttons ko import kiya
import { MyCustomButton, BackButton } from "../components/buttons";
import { useNavigate } from "react-router";

export function FeaturesDetail() {
  const navigate = useNavigate()

  const backbtn = () => {
    navigate("/")
  }
  return (
    <section className="bg-white py-20 min-h-screen">
      
      {/* Top Buttons Row (Consistency maintained) */}
      <div className="container mx-auto px-6 mb-12 flex items-center relative">
        {/* Back Button component */}
        <BackButton onClick={backbtn} />

        {/* Explore Button centered */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <MyCustomButton text="Explore Dashboard" />
        </div>
      </div>

      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-900">
          Advanced Platform Features
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Feature
            icon={Fingerprint}
            title="Biometric & Geo-fencing"
            desc="Employees mark attendance using mobile biometrics with real-time location validation. No more proxy attendance."
          />
          <Feature
            icon={Cpu}
            title="AI Payroll Automation"
            desc="Automated salary processing including tax, insurance, and bonuses with zero manual errors. Save hours every month."
          />
          <Feature
            icon={Shield}
            title="Compliance Ready"
            desc="Built-in labor law compliance with automated deductions and audit-ready reports. Stay safe legally."
          />
          <Feature
            icon={Smartphone}
            title="Employee Mobile App"
            desc="Dedicated employee portal to check attendance, download payslips, and request leave directly from their phone."
          />
        </div>
      </div>
    </section>
  );
}

function Feature({ icon: Icon, title, desc }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5 }}
      className="border border-slate-100 rounded-2xl p-8 hover:shadow-2xl hover:border-blue-100 transition-all bg-white group"
    >
      <div className="bg-blue-50 w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-900 transition-colors">
        <Icon className="h-7 w-7 text-blue-900 group-hover:text-white transition-colors" />
      </div>
      <h3 className="font-bold text-xl mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
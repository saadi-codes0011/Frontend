import { motion } from "framer-motion";
import { BarChart3, Fingerprint, Wallet, CalendarCheck } from "lucide-react";
import Navbar from "../components/navbar";
import { PrimaryButton, OutlineButton } from "../components/buttons";
import { useNavigate } from "react-router";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};


export default function LandingPage() {
  const navigate = useNavigate()
  return (
    <div className="w-full scroll-smooth text-slate-800 bg-white font-sans overflow-x-hidden">
      <Navbar />
      <section className="pt-40 pb-24 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white text-center relative overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-10"
        />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Simplify Your <span className="text-blue-300">Workforce</span> Management
            </h2>
            <p className="max-w-2xl mx-auto text-slate-200 mb-10 text-lg md:text-xl">
              Automate attendance, payroll, and HR operations with a secure and intelligent platform built for growth.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <div onClick={()=>navigate("/dashboard")}>
              <PrimaryButton text="Get Started for Free" />
              </div>
            <OutlineButton text="Watch Demo" />
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4 text-slate-900">Everything you need in one place</h3>
            <p className="text-slate-600 max-w-xl mx-auto italic font-medium">Built for modern coaching centers and businesses.</p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={Fingerprint} title="Smart Attendance" desc="Real-time tracking with Biometric & Geo-fencing support." />
            <FeatureCard icon={Wallet} title="Automated Payroll" desc="Process salaries, taxes, and bonuses with a single click." />
            <FeatureCard icon={BarChart3} title="Insightful Analytics" desc="Dynamic reports for HR, Finance, and Management teams." />
            <FeatureCard icon={CalendarCheck} title="Leave Management" desc="Simplified request and approval workflow for all staff." />
          </motion.div>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl font-bold text-center mb-16">
            Three Simple Steps to Success
          </motion.h3>
          <div className="grid gap-12 md:grid-cols-3">
            <StepCard step="01" title="Register Account" desc="Sign up in minutes and invite your team." />
            <StepCard step="02" title="Onboard Staff" desc="Import your staff list or add them manually." />
            <StepCard step="03" title="Automate & Relax" desc="Let the system handle attendance and payslips." />
          </div>
        </div>
      </section>
      <section className="py-24 bg-blue-900 text-white">
        <div className="container mx-auto px-6 grid gap-16 md:grid-cols-2 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
            <h3 className="text-4xl font-bold mb-6 italic leading-snug">"This system saved our team 20 hours a week."</h3>
            <p className="text-blue-100 mb-8 text-lg">Join hundreds of companies that have modernized their workflow.</p>
          </motion.div>
          
          <motion.div whileHover={{ y: -5 }} className="bg-white shadow-2xl rounded-2xl overflow-hidden p-8 text-slate-800">
            <h4 className="text-2xl font-bold mb-6">Ready to upgrade?</h4>
            <form className="space-y-4">
              <input className="w-full border border-slate-300 p-3 rounded-md outline-none focus:border-blue-900 transition" placeholder="Full Name" />
              <input className="w-full border border-slate-300 p-3 rounded-md outline-none focus:border-blue-900 transition" placeholder="Email Address" />
              <button className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-md font-bold text-lg shadow-lg transition transform active:scale-95">
                Get a Custom Quote
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 text-center border-t border-slate-800">
          <p>© 2026 SmartPay Systems. All rights reserved.</p>
      </footer>
    </div>
  );
}
function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <motion.div variants={fadeIn} whileHover={{ y: -10, boxShadow: "0px 20px 40px rgba(0,0,0,0.1)" }} className="bg-white border border-slate-100 rounded-2xl p-8 text-center transition-all duration-300">
      <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
        <Icon className="h-8 w-8 text-blue-900" />
      </div>
      <h4 className="font-bold text-xl mb-3 text-slate-800">{title}</h4>
      <p className="text-slate-600 leading-relaxed text-sm">{desc}</p>
    </motion.div>
  );
}

function StepCard({ step, title, desc }: any) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative p-8 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
      <div className="text-7xl font-black text-blue-900/5 absolute -top-2 -right-2">{step}</div>
      <h4 className="font-bold text-xl mb-2 text-blue-900 relative z-10">{title}</h4>
      <p className="text-slate-500 text-sm relative z-10">{desc}</p>
    </motion.div>
  );
}







// echo "# Frontend" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/saadi-codes0011/Frontend.git
// git push -u origin main
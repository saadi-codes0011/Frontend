import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
// Reusable buttons ko import kiya
import { MyCustomButton, BackButton } from "../components/buttons";
import { useNavigate } from "react-router";

export function Pricing() {
  const navigate = useNavigate()

  const backbtn = () => {
    navigate("/")
  }
  return (
    <section className="bg-white py-20 min-h-screen">
      
      {/* Top Buttons Row (Consistency maintained) */}
      <div className="container mx-auto px-6 mb-12 flex items-center relative">
        {/* Reusable Back Button */}
        <BackButton onClick={backbtn} />

        {/* Reusable Explore Button Centered */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <MyCustomButton text="Explore Dashboard" />
        </div>
      </div>

      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-4">Pricing Plans</h2>
        <p className="text-center text-slate-600 mb-12">Choose the perfect plan for your institution's growth.</p>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
          <PriceCard title="Basic" price="$29" desc="Up to 20 staff, attendance only" />
          <PriceCard title="Pro" price="$79" desc="Unlimited staff, payroll + attendance + leave" highlight />
          <PriceCard title="Enterprise" price="Custom" desc="API access & custom workflows for large centers" />
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <FAQ q="Is my data secure?" a="Yes, we use enterprise-grade AES-256 encryption and daily cloud backups to ensure your data is always safe." />
            <FAQ q="Can I upgrade later?" a="Absolutely! You can upgrade or downgrade your plan at any time through your dashboard settings." />
            <FAQ q="Do you provide onboarding?" a="Yes, for Pro and Enterprise plans, we provide a dedicated account manager to help you set up everything." />
          </div>
        </div>
      </div>
    </section>
  );
}

function PriceCard({ title, price, desc, highlight }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.5 }}
      className={`relative border rounded-2xl p-8 text-center transition-all ${
        highlight 
        ? "border-blue-900 shadow-2xl bg-white scale-105 z-10" 
        : "border-slate-100 shadow-lg bg-slate-50"
      }`}
    >
      {highlight && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-900 text-white px-4 py-1 rounded-full text-xs font-bold">
          MOST POPULAR
        </span>
      )}
      <h3 className="font-bold text-xl mb-2 text-slate-800">{title}</h3>
      <div className="flex items-center justify-center gap-1 mb-4">
        <span className="text-4xl font-black text-blue-900">{price}</span>
        {price !== "Custom" && <span className="text-slate-500 text-sm">/mo</span>}
      </div>
      <p className="text-slate-600 text-sm mb-6 leading-relaxed">{desc}</p>
      
      {/* Visual Checklist */}
      <ul className="text-left space-y-3 mb-8">
        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={16} className="text-green-500"/> Core HR Features</li>
        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={16} className="text-green-500"/> Email Support</li>
      </ul>

      <button className={`w-full py-3 rounded-xl font-bold transition-colors ${
        highlight ? "bg-blue-900 text-white hover:bg-blue-800" : "bg-slate-200 text-slate-800 hover:bg-slate-300"
      }`}>
        Get Started
      </button>
    </motion.div>
  );
}

function FAQ({ q, a }: any) {
  return (
    <details className="group border border-slate-200 rounded-xl p-4 bg-white hover:border-blue-900 transition-all cursor-pointer">
      <summary className="font-bold text-slate-800 flex justify-between items-center list-none">
        {q}
        <span className="text-blue-900 transition-transform group-open:rotate-180">▼</span>
      </summary>
      <p className="text-slate-600 text-sm mt-3 leading-relaxed border-t pt-3">{a}</p>
    </details>
  );
}
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, PlayCircle } from "lucide-react";


export const PrimaryButton = ({ text }: { text: string }) => (
  <motion.button 
    whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(255,255,255,0.2)" }}
    whileTap={{ scale: 0.95 }}
    className="bg-white text-blue-900 px-8 py-4 rounded-md text-lg font-bold transition flex items-center justify-center gap-2 shadow-xl"
  >
    {text} <ArrowRight className="h-5 w-5" />
  </motion.button>
);

export const OutlineButton = ({ text }: { text: string }) => (
  <motion.button 
    whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
    className="border border-white/30 text-white px-8 py-4 rounded-md text-lg font-semibold flex items-center justify-center gap-2 transition"
  >
    <PlayCircle className="h-5 w-5" /> {text}
  </motion.button>
);

export const MyCustomButton = ({ text }: { text: string }) => {
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-blue-900 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg"
    >
      {text} <ArrowRight size={18} />
    </motion.button>
  );
};

// Naya Back Button jo aapne manga
export const BackButton = ({ onClick }: { onClick: () => void }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ x: -5 }}
    whileTap={{ scale: 0.95 }}
    className="flex items-center gap-2 text-slate-600 hover:text-blue-900 font-semibold transition-colors"
  >
    <ArrowLeft size={20} /> Back to Home
  </motion.button>
);
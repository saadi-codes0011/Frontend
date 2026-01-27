import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const loginbtn = () => {
        navigate("/login")
    }

    const signupbtn = () => {
        navigate("/signup")
    }

  const menuItems = [
    { name: "Home", path: "/Home" },
    { name: "Features", path: "/features" },
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur border-b">
      <nav className="container mx-auto flex h-16 items-center justify-between px-6">
        
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-xl font-bold text-blue-900 cursor-pointer"
        >
          <Link to="/">SmartPay</Link>
        </motion.h1>

        {/* MENU */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <motion.li
                key={item.name}
                whileHover={{ y: -2 }}
                className={`cursor-pointer transition ${
                  isActive
                    ? "text-blue-900 font-semibold"
                    : "text-slate-600 hover:text-blue-900"
                }`}
              >
                <Link to={item.path}>{item.name}</Link>
              </motion.li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
            <button onClick={loginbtn} className="text-blue-900 hover:text-blue-700 font-semibold px-4 py-2 transition text-sm">
              Login
            </button>

            <motion.button
              onClick={signupbtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-900 hover:bg-blue-800 text-white px-5 py-2 rounded-md font-medium transition text-sm flex items-center gap-2 shadow-md"
            >
              <UserPlus className="h-4 w-4" />
              Create Account
            </motion.button>
        </div>
      </nav>
    </header>
  );
}

import { motion } from "motion/react";

export default function Navbar() {
  const navItems = [
    { name: "Beranda", href: "#home" },
    { name: "Tentang", href: "#about" },
    { name: "Keahlian", href: "#skills" },
    { name: "Proyek", href: "#projects" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="glass px-6 py-3 rounded-full flex items-center gap-8 shadow-xl border-white/50">
        <a href="#home" className="text-slate-900 font-display font-bold tracking-tighter text-xl">
          RHP<span className="text-brand">.</span>
        </a>
        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              className="text-sm font-semibold hover:text-brand transition-colors text-slate-600"
            >
              {item.name}
            </a>
          ))}
        </div>
        <a 
          href="#contact" 
          className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-brand transition-all active:scale-95 shadow-md"
        >
          Hubungi Saya
        </a>
      </div>
    </motion.nav>
  );
}

import { motion } from "motion/react";
import { Terminal, Github, Linkedin, Mail, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-20">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/20 bg-brand/5 text-brand text-xs font-bold mb-8 uppercase tracking-widest"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
          </span>
          Magang Pusdatin Bawaslu RI
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-black mb-6 leading-[0.9] text-slate-900">
          RIZKY HELKY <span className="text-brand">PURWADI.</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-500 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          <span className="text-slate-800 font-medium">Full-stack Developer</span> yang fokus pada pengembangan sistem informasi pemerintahan yang skalabel dengan ekosistem <span className="text-brand font-normal">Laravel</span> & <span className="text-brand font-normal">Vue.js</span>.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#projects" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand hover:scale-105 transition-all group shadow-lg shadow-slate-200">
            Lihat Portofolio
            <Terminal className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          </a>
          <div className="flex gap-2">
            {[ 
              { icon: Github, href: "#" }, 
              { icon: Linkedin, href: "#" }, 
              { icon: Mail, href: "mailto:helkypurwadi@gmail.com" } 
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.href}
                className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:border-brand/50 hover:bg-brand/5 transition-colors group"
                target="_blank"
                rel="noreferrer"
              >
                <social.icon className="w-5 h-5 text-slate-400 group-hover:text-brand transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}

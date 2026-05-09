import { motion } from "motion/react";
import { Code2, Cpu, Database, Layout, Shapes, Zap } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Core Development",
      icon: Code2,
      skills: ["PHP", "Laravel", "JavaScript", "Vue.js", "TypeScript"]
    },
    {
      title: "Database & Backend",
      icon: Database,
      skills: ["MySQL / PostgreSQL", "Redis", "Rest API", "OAuth Integration"]
    },
    {
      title: "Analytical Engine",
      icon: Cpu,
      description: "Analisis logika mendalam berbasis Matematika & Fisika untuk optimasi algoritma.",
      skills: ["Logika Algoritma", "Optimasi Sistem", "Skalabilitas Data"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4">Senjata Teknologi</h2>
          <h3 className="text-4xl font-bold text-slate-900">Keahlian Teknis & Analitis</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl hover:border-brand/40 hover:shadow-lg transition-all group border-slate-200"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors">
                <cat.icon className="w-7 h-7 text-brand" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{cat.title}</h4>
              {cat.description && (
                <p className="text-sm text-slate-500 mb-6 font-medium leading-relaxed">{cat.description}</p>
              )}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span 
                    key={skill}
                    className="px-3 py-1 bg-slate-100/50 border border-slate-200 rounded-lg text-xs font-mono text-slate-600 group-hover:text-brand group-hover:border-brand/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Visual progress mock or specific tech icons could go here */}
        <div className="mt-20 glass p-10 rounded-[40px] flex flex-wrap justify-between items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all border-slate-100 shadow-sm">
          <div className="flex items-center gap-3"><Zap className="text-brand w-5 h-5"/> <span className="font-display font-bold text-slate-800 italic">Laravel</span></div>
          <div className="flex items-center gap-3"><Shapes className="text-brand w-5 h-5"/> <span className="font-display font-bold text-slate-800 italic">Vue.js 3</span></div>
          <div className="flex items-center gap-3"><Layout className="text-brand w-5 h-5"/> <span className="font-display font-bold text-slate-800 italic">Tailwind CSS</span></div>
          <div className="flex items-center gap-3"><Database className="text-brand w-5 h-5"/> <span className="font-display font-bold text-slate-800 italic">PostgreSQL</span></div>
          <div className="flex items-center gap-3"><Cpu className="text-brand w-5 h-5"/> <span className="font-display font-bold text-slate-800 italic">TypeScript</span></div>
        </div>
      </div>
    </section>
  );
}

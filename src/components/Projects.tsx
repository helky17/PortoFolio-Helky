import { motion } from "motion/react";
import { ExternalLink, Github, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Siwaslih (Bawaslu RI)",
      id: "siwaslih",
      role: "Full-stack Developer (Lead Intern)",
      tags: ["Laravel", "Vue.js", "MySQL", "Inertia.js"],
      problem: "Membutuhkan sistem pemantauan hasil pemilu yang dapat menangani ribuan laporan serentak dengan integritas data tinggi tanpa latensi besar.",
      solution: "Mengimplementasikan arsitektur database teroptimasi dan mekanisme state management di Vue.js untuk sinkronisasi data real-time yang efisien serta integrasi OAuth Bawaslu.",
      status: "In Production / Skripsi Topic"
    },
    {
      title: "SAIBERDIT-FRONTEND",
      id: "saiberdit",
      role: "Frontend Engineer",
      tags: ["Vue 3", "Vite", "TypeScript", "Tailwind CSS"],
      problem: "Interface lama mengalami kendala performa dan sulit dimaintain karena kurangnya standar type-safety dan modularitas komponen.",
      solution: "Refaktor total menggunakan Vue 3 & TypeScript dengan standar Atomic Design, meningkatkan kecepatan build dan memastikan skalabilitas pengembangan fitur di masa depan.",
      status: "Operational"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4">Portofolio</h2>
          <h3 className="text-4xl font-bold text-slate-900">Proyek Unggulan</h3>
        </div>

        <div className="space-y-12">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-[40px] overflow-hidden border-slate-200 flex flex-col lg:flex-row group bg-white shadow-xl shadow-slate-100"
            >
              <div className="lg:w-1/2 p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100">
                <div>
                   <div className="flex justify-between items-start mb-6">
                    <div className="text-xs font-mono text-brand bg-brand/10 border border-brand/20 px-3 py-1 rounded-full">{proj.status}</div>
                    <div className="flex gap-4">
                      <Github className="w-5 h-5 text-slate-400 hover:text-slate-900 cursor-pointer transition-colors" />
                      <ExternalLink className="w-5 h-5 text-slate-400 hover:text-slate-900 cursor-pointer transition-colors" />
                    </div>
                  </div>
                  <h4 className="text-3xl font-bold mb-2 text-slate-900 group-hover:text-brand transition-colors">{proj.title}</h4>
                  <p className="text-slate-500 font-bold mb-6 uppercase text-xs tracking-widest">{proj.role}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.tags.map(tag => (
                      <span key={tag} className="text-[10px] text-slate-600 font-bold border border-slate-200 bg-slate-50 px-2 py-1 rounded uppercase">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-brand" />
                    Key Achievement
                  </div>
                  <p className="text-sm text-slate-600 italic leading-relaxed">
                    Berhasil mengintegrasikan standar keamanan tinggi Pusdatin dalam arsitektur modern.
                  </p>
                </div>
              </div>

              <div className="lg:w-1/2 p-10 flex flex-col gap-8 justify-center bg-slate-50/30">
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
                    <AlertTriangle className="w-5 h-5 text-red-500 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-red-600 uppercase tracking-tighter mb-1 font-display">Masalah Teknis</div>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">{proj.problem}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-brand/20 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-brand mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-brand uppercase tracking-tighter mb-1 font-display">Solusi Digital</div>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">{proj.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

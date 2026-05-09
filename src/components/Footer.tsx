import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 border-t border-slate-100 relative overflow-hidden bg-slate-50">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-slate-900 tracking-tight">Mulai Kolaborasi <br/> Profesional Sekarang <span className="text-brand">.</span></h2>
            <div className="flex flex-wrap gap-4">
              <a 
                href="mailto:helkypurwadi@gmail.com" 
                className="bg-slate-900 text-white font-bold px-8 py-4 rounded-2xl flex items-center gap-3 hover:bg-brand transition-all shadow-xl shadow-slate-200"
              >
                Kirim Email
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <div className="flex gap-2">
                {[
                  { icon: Github, href: "#", name: "GitHub" },
                  { icon: Linkedin, href: "#", name: "LinkedIn" }
                ].map((social) => (
                  <a 
                    key={social.name}
                    href={social.href}
                    className="glass w-14 h-14 flex items-center justify-center rounded-2xl text-slate-600 hover:text-brand hover:border-brand/40 transition-all border-slate-200 shadow-sm"
                    title={social.name}
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="md:text-right space-y-4">
             <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">Alamat Email</div>
             <p className="text-xl text-slate-900 font-display font-medium">helkypurwadi@gmail.com</p>
             <div className="pt-8">
               <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Built with Excellence by</div>
               <div className="text-sm font-bold text-slate-900 mt-1">Rizky Helky Purwadi © 2024</div>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

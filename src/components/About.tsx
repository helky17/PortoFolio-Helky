import { motion } from "motion/react";
import { GraduationCap, Landmark, Briefcase } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-8 h-px bg-brand" /> Tentang Saya
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Antusiasme pada Teknologi, Akar pada Budaya.
          </h3>
          <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
            <p>
              Saya adalah mahasiswa <span className="text-slate-900 font-medium">Informatika Semester 6</span> yang memiliki obsesi pada efisiensi kode dan skalabilitas sistem. Perjalanan profesional saya saat ini sedang ditempa melalui program magang di <span className="text-slate-900 font-medium">Pusdatin Bawaslu RI</span>, di mana saya berkontribusi langsung dalam pengembangan ekosistem digital untuk pengawasan pemilu.
            </p>
            <p>
              Di balik kecintaan saya pada logika <span className="text-brand">Matematika dan Fisika</span>, saya juga memiliki dedikasi tinggi dalam menempuh pendidikan di <span className="text-slate-900 font-medium">Universitas Bung Karno</span>. Bagi saya, filosofi kebangsaan dan semangat intelektual di kampus adalah fondasi dalam membangun sistem informasi yang kokoh dan bermanfaat bagi masyarakat.
            </p>
            <p>
              Saat ini, saya sedang mengembangkan aplikasi <span className="text-brand italic font-medium">Siwaslih</span>—sebuah proyek yang tidak hanya menjadi bagian dari tanggung jawab magang saya, tetapi juga sedang saya persiapkan menjadi topik <span className="text-slate-900 font-medium">Skripsi</span> saya untuk mengoptimalkan integritas data pengawasan di lapangan.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="glass p-8 rounded-3xl flex flex-col gap-4 border-slate-100 shadow-sm">
                <GraduationCap className="w-8 h-8 text-brand" />
                <div>
                  <div className="text-slate-900 font-bold">Semester 6</div>
                  <div className="text-xs text-slate-500">Informatika</div>
                </div>
              </div>
              <div className="bg-slate-900 p-8 rounded-3xl flex flex-col gap-4 text-white shadow-xl shadow-slate-200">
                <Briefcase className="w-8 h-8 text-brand" />
                <div>
                  <div className="font-bold uppercase tracking-tight">Magang</div>
                  <div className="text-xs font-medium opacity-80 text-white/70">Bawaslu RI</div>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <div className="border border-slate-200 p-8 rounded-3xl flex flex-col gap-4 h-full aspect-square justify-center text-center bg-slate-50 shadow-inner">
                <Landmark className="w-10 h-10 text-brand mx-auto" />
                <div>
                  <div className="text-slate-900 font-bold leading-tight uppercase tracking-tighter">University</div>
                  <div className="text-[10px] text-slate-500 mt-1 italic leading-tight font-medium">Universitas Bung Karno</div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand/5 blur-[80px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}

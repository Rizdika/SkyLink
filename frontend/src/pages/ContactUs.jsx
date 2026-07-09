import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, Hash, Award, Compass } from 'lucide-react'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

const TEAM_MEMBERS = [
  {
    nama: "RISDIKA WILIAM WANG",
    nim: "241351138",
    email: "rizdika.william@gmail.com",
    telepon: "+62 812-8861-8040",
    foto: "/Risdika Wiliam Wang.png",
    peran: "Lead Developer"
  },
  {
    nama: "RIPQY PUTRA HIDAYAH",
    nim: "241351151",
    email: "ripqy.putra@gmail.com",
    telepon: "+62 895-2347-3686",
    foto: "/Ripqy Putra Hidayah.jpeg",
    peran: "Backend Engineer"
  },
  {
    nama: "ICHWAN SUSILO NUGROHO",
    nim: "241351063",
    email: "ichwan@gmail.com",
    telepon: "+62 858-4687-9432",
    foto: "/Ichwan Susilo Nugroho.jpeg",
    peran: "UI/UX Designer"
  },
  {
    nama: "MUHAMMAD FADLAN KUSUMA",
    nim: "241351140",
    email: "fadlan@gmail.com",
    telepon: "+62 838-0627-8694",
    foto: "/Muhammad Fadlan Kusuma.jpeg",
    peran: "Database Administrator"
  },
  {
    nama: "FIKRI AHMAD ZAELANI",
    nim: "241351149",
    email: "fiki.aj@gmail.com",
    telepon: "+62 815-7222-2098",
    foto: "/Fikri Ahmad Zaelani.jpeg",
    peran: "QA & Tester"
  }
]

export default function ContactUs() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 flex flex-col justify-between select-none transition-colors duration-300 font-sans p-6 sm:p-12 relative overflow-hidden">
      
      {/* Dynamic background accents */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto space-y-10 relative z-10">
        
        {/* Back Button & Header */}
        <div className="space-y-6">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-semibold shadow-sm transition-all cursor-pointer w-fit"
          >
            <ArrowLeft size={14} />
            <span>Kembali ke Login</span>
          </motion.button>

          <div className="border-b border-slate-200 dark:border-white/[0.08] pb-6">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
                <Compass size={12} />
                Developer Team
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Hubungi Kami (Contact Us)</h1>
            <p className="text-slate-500 dark:text-zinc-400 text-sm mt-1">
              Proyek Aplikasi Hotspot Billing SkyLink untuk Ujian Akhir Semester (UAS) Pemrograman Berbasis Objek.
            </p>
          </div>
        </div>

        {/* Developers Cards Row */}
        <div className="flex flex-wrap justify-center gap-6">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.nim}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: index * 0.08 }}
              className="w-full sm:w-[340px] bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all flex flex-col justify-between"
            >
              {/* Card top details */}
              <div className="space-y-5">
                {/* Profile photo container */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={member.foto}
                      alt={member.nama}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/30 shadow-md group-hover:border-indigo-500 transition-colors"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-indigo-500 text-white flex items-center justify-center shadow-md">
                      <Award size={12} />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-base truncate text-slate-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                      {member.nama}
                    </h3>
                    <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">
                      {member.peran}
                    </p>
                  </div>
                </div>

                {/* Info List */}
                <div className="space-y-2.5 pt-2 font-medium text-xs text-slate-600 dark:text-zinc-400">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center shrink-0">
                      <Hash size={12} className="text-slate-400 dark:text-zinc-500" />
                    </div>
                    <span className="font-mono">{member.nim} (NIM)</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center shrink-0">
                      <Mail size={12} className="text-slate-400 dark:text-zinc-500" />
                    </div>
                    <a href={`mailto:${member.email}`} className="hover:text-indigo-500 hover:underline truncate">
                      {member.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center shrink-0">
                      <Phone size={12} className="text-slate-400 dark:text-zinc-500" />
                    </div>
                    <a href={`tel:${member.telepon}`} className="hover:text-indigo-500 hover:underline">
                      {member.telepon}
                    </a>
                  </div>
                </div>
              </div>

              {/* Card Footer Accent */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] text-slate-400 dark:text-zinc-500 font-mono">
                <span>PBO Kelompok 5</span>
                <span className="font-bold">UAS 2026</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Page Footer */}
      <footer className="w-full text-center text-[10px] text-slate-400 dark:text-zinc-600 mt-12 py-4 border-t border-slate-200 dark:border-white/[0.06]">
        &copy; 2026 SkyLink Project. All rights reserved. Made with &hearts; by Kelompok 5.
      </footer>
    </div>
  )
}

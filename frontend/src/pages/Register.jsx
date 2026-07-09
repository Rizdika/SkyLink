import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Sun, Moon, Zap, Wifi, ShieldCheck, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 380, damping: 30 }

const SHOWCASE_SLIDES = [
  { id: 0, tag: "STABIL & CEPAT", title: "Internet Tanpa Hambatan", desc: "Nikmati koneksi Wi-Fi berkecepatan tinggi untuk streaming, bekerja, hingga bermain game tanpa putus." },
  { id: 1, tag: "AKTIVASI INSTAN", title: "Terhubung dalam Detikan", desc: "Pilih paket internet yang kamu mau, selesaikan pembayaran, dan jaringan langsung siap digunakan." },
  { id: 2, tag: "AMAN & PRIVAT", title: "Privasi Kamu Terjaga", desc: "Sistem mengunci sesi peramban secara otomatis untuk memastikan keamanan data pribadi kamu saat berselancar." }
]

export default function Register() {
  const navigate = useNavigate()
  const { tema, gantiTema, register } = useApp()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [konfirmasi, setKonfirmasi] = useState('')
  const [error, setError] = useState('')
  const [slideAktif, setSlideAktif] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideAktif(prev => (prev + 1) % SHOWCASE_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')

    if (password !== konfirmasi) {
      setError("Kata sandi dan konfirmasi tidak cocok.")
      return
    }

    try {
      register(username, email, password)
      navigate('/login', { 
        state: { pesanFlash: 'Akun kamu berhasil didaftarkan. Silakan masuk.' } 
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen w-full bg-slate-50 dark:bg-[#111116] transition-colors duration-300 font-sans select-none overflow-hidden">

      <div className="hidden lg:flex lg:col-span-7 flex-col justify-between p-12 bg-[#09090b] text-white relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[150px]" />
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <img src="/Skylink_logo_nb.png" alt="Logo" className="w-8 h-8 object-contain" />
          <span className="font-bold tracking-wide text-base">SkyLink Wi-Fi</span>
        </div>

        <div className="relative z-10 my-auto w-full max-w-sm mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideAktif}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={SPRING}
              className="rounded-2xl bg-zinc-900/80 border border-white/10 p-6 backdrop-blur-xl shadow-2xl"
            >
              {slideAktif === 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/5 pb-3">
                    <span className="flex items-center gap-2"><Zap size={14} className="text-sky-400" /> Kecepatan Rata-rata</span>
                    <span className="font-mono text-emerald-400 font-medium">OPTIMAL</span>
                  </div>
                  <div className="text-3xl font-mono font-bold">148.2 <span className="text-xs font-normal text-sky-400">Mbps</span></div>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '88%' }} transition={{ duration: 1.2, ease: "easeOut" }} className="bg-sky-400 h-full rounded-full" />
                  </div>
                </div>
              )}
              {slideAktif === 1 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/5 pb-2">
                    <span className="flex items-center gap-2"><Wifi size={14} className="text-sky-400" /> Akses Hotspot</span>
                    <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded font-medium">INSTAN</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-sm flex justify-between">
                    <span>VOUCHER-AKTIF</span>
                    <span className="text-sky-400">Siap Pakai</span>
                  </div>
                </div>
              )}
              {slideAktif === 2 && (
                <div className="space-y-3 text-center py-2">
                  <ShieldCheck size={36} className="text-sky-400 mx-auto" />
                  <div className="text-sm font-medium">Sesi Berselancar Aman</div>
                  <div className="text-xs text-zinc-400">Jalur koneksi kamu terlindungi secara otomatis.</div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div key={slideAktif} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <span className="inline-block px-2.5 py-1 rounded-md bg-sky-500/10 text-[10px] font-bold tracking-widest text-sky-400 uppercase mb-3">
                {SHOWCASE_SLIDES[slideAktif].tag}
              </span>
              <h2 className="text-3xl font-bold mb-2">{SHOWCASE_SLIDES[slideAktif].title}</h2>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">{SHOWCASE_SLIDES[slideAktif].desc}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-2">
            {SHOWCASE_SLIDES.map((_, idx) => (
              <button key={idx} onClick={() => setSlideAktif(idx)} className={`h-1.5 rounded-full transition-all duration-300 ${idx === slideAktif ? 'w-8 bg-sky-400' : 'w-2 bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative flex items-center justify-center p-8 sm:p-14 bg-slate-50 dark:bg-[#111116] text-slate-900 dark:text-zinc-100 transition-colors duration-300">
        
        <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-slate-300 dark:via-white/20 to-transparent pointer-events-none z-30" />
        
        <button onClick={gantiTema} className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 hover:scale-105 transition-all shadow-sm">
          {tema === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-sm space-y-6">
          
          <div className="lg:hidden flex items-center gap-3 mb-6">
            <img src="/Skylink_logo_nb.png" alt="SkyLink" className="w-8 h-8 object-contain" />
            <span className="text-sm font-bold tracking-tight">SKYLINK</span>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">Buat Akun Baru</h1>
            <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5">
              Sudah punya akun? <Link to="/login" className="text-sky-600 dark:text-sky-400 font-medium hover:underline">Masuk di sini</Link>
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: [-8, 8, -8, 8, 0] }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-start gap-2"
              >
                <AlertCircle size={14} className="text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                <p className="text-xs text-red-600 dark:text-red-200 font-medium">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a22] border border-slate-300 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
                placeholder="Pilih nama panggilan"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Alamat Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a22] border border-slate-300 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
                placeholder="nama@emailanda.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Kata Sandi</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a22] border border-slate-300 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Konfirmasi Sandi</label>
              <input
                type="password"
                required
                value={konfirmasi}
                onChange={e => setKonfirmasi(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a22] border border-slate-300 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
                placeholder="••••••••"
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-medium text-sm transition-all shadow-lg shadow-sky-600/20 dark:shadow-sky-500/20 mt-2"
            >
              Daftar Akun Baru
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

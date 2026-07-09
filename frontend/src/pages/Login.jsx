import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Sun, Moon, CheckCircle2, ShieldCheck, Zap, Wifi, AlertCircle, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 380, damping: 30 }

const SHOWCASE_SLIDES = [
  { id: 0, tag: "STABIL & CEPAT", title: "Internet Tanpa Hambatan", desc: "Nikmati koneksi Wi-Fi berkecepatan tinggi untuk streaming, bekerja, hingga bermain game tanpa putus." },
  { id: 1, tag: "AKTIVASI INSTAN", title: "Terhubung dalam Detikan", desc: "Pilih paket internet yang kamu mau, selesaikan pembayaran, dan jaringan langsung siap digunakan." },
  { id: 2, tag: "AMAN & PRIVAT", title: "Privasi Kamu Terjaga", desc: "Sistem mengunci sesi peramban secara otomatis untuk memastikan keamanan data pribadi kamu saat berselancar." }
]

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { tema, gantiTema, login, mintaKodeReset, validasiOtpReset, simpanPasswordBaru } = useApp()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [ingatSaya, setIngatSaya] = useState(false)
  const [error, setError] = useState(null)
  const [slideAktif, setSlideAktif] = useState(0)

  const [bukaModalReset, setBukaModalReset] = useState(false)
  const [langkahReset, setLangkahReset] = useState(1)
  const [emailReset, setEmailReset] = useState('')
  const [inputOtp, setInputOtp] = useState('')
  const [sandiBaru, setSandiBaru] = useState('')
  const [konfirmSandi, setKonfirmSandi] = useState('')
  const [errorReset, setErrorReset] = useState(null)
  const [pesanSukses, setPesanSukses] = useState(null)
  const [pesanFlash, setPesanFlash] = useState(null)
  const [otpAktifDev, setOtpAktifDev] = useState(null)

  useEffect(() => {
    if (location.state?.pesanFlash) {
      setPesanFlash(location.state.pesanFlash)
      window.history.replaceState({}, document.title)
    }
  }, [location])

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideAktif(prev => (prev + 1) % SHOWCASE_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (pesanSukses) {
      const t = setTimeout(() => setPesanSukses(null), 5000)
      return () => clearTimeout(t)
    }
  }, [pesanSukses])

  useEffect(() => {
    if (pesanFlash) {
      const t = setTimeout(() => setPesanFlash(null), 5000)
      return () => clearTimeout(t)
    }
  }, [pesanFlash])

  const handleLogin = (e) => {
    e.preventDefault()
    setError(null)
    try {
      const loggedInUser = login(identifier, password, ingatSaya)
      if (loggedInUser && (loggedInUser.role === 'ADMIN' || loggedInUser.role === 'MODERATOR')) {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(err.message)
    }
  }

  const handleLangkah1 = (e) => {
    e.preventDefault()
    setErrorReset(null)
    try {
      const otpGenerated = mintaKodeReset(emailReset)
      setOtpAktifDev(otpGenerated)
      setLangkahReset(2)
    } catch (err) {
      setErrorReset(err.message)
    }
  }

  const handleLangkah2 = (e) => {
    e.preventDefault()
    setErrorReset(null)
    try {
      validasiOtpReset(inputOtp)
      setLangkahReset(3)
    } catch (err) {
      setErrorReset(err.message)
    }
  }

  const handleSimpanSandiBaru = (e) => {
    e.preventDefault()
    setErrorReset(null)
    if (sandiBaru !== konfirmSandi) {
      setErrorReset('Password baru tidak cocok!')
      return
    }
    simpanPasswordBaru(emailReset, sandiBaru)
    tutupModal()
    setPesanSukses('Password berhasil diperbarui. Silakan login.')
  }

  const tutupModal = () => {
    setBukaModalReset(false)
    setLangkahReset(1)
    setEmailReset('')
    setInputOtp('')
    setSandiBaru('')
    setKonfirmSandi('')
    setErrorReset(null)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen w-full bg-slate-50 dark:bg-[#111116] transition-colors duration-300 font-sans select-none overflow-hidden">
      
      <div className="hidden lg:flex lg:col-span-7 flex-col justify-between p-12 bg-[#09090b] text-white relative select-none overflow-hidden">
        
        <div className="absolute inset-0 bg-[#09090b]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-lg h-[350px] bg-gradient-to-b from-white/[0.035] via-transparent to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3">
          <img src="/Skylink_logo_nb.png" alt="SkyLink" className="w-7 h-7 object-contain opacity-90" />
          <span className="font-semibold tracking-wide text-sm text-zinc-200 font-sans">SkyLink Wi-Fi</span>
        </div>

        <div className="relative z-10 my-auto w-full max-w-sm mx-auto pr-4">
          
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={slideAktif}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="w-full rounded-2xl bg-[#121215] border border-white/[0.09] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9)] relative"
              >
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {slideAktif === 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/5 pb-3">
                      <span className="flex items-center gap-2 font-medium text-zinc-300"><Zap size={13} className="text-sky-400"/> Kualitas Koneksi</span>
                      <span className="font-mono text-[10px] text-emerald-400 font-semibold tracking-wider">STABIL</span>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Rata-rata Unduhan</div>
                      <div className="text-3xl font-mono text-white font-bold tracking-tight">
                        148.2 <span className="text-xs font-sans font-normal text-zinc-400">Mbps</span>
                      </div>
                    </div>
                    <div className="w-full bg-zinc-800/60 h-1 rounded-full overflow-hidden">
                      <div className="bg-sky-400 h-full w-[88%]" />
                    </div>
                  </div>
                )}

                {slideAktif === 1 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/5 pb-2.5">
                      <span className="flex items-center gap-2 font-medium text-zinc-300"><Wifi size={13} className="text-sky-400"/> Akses Hotspot</span>
                      <span className="text-[10px] text-sky-400 font-mono">INSTAN</span>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs flex justify-between items-center">
                      <span className="text-zinc-300 tracking-wider">SKY-9921-PASS</span>
                      <span className="text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded text-[10px]">3 Jam</span>
                    </div>
                    <p className="text-[11px] text-zinc-500 text-center pt-1">Terbuka otomatis setelah pembayaran.</p>
                  </div>
                )}

                {slideAktif === 2 && (
                  <div className="space-y-2.5 text-center py-2">
                    <ShieldCheck size={32} className="text-sky-400 mx-auto stroke-[1.5]" />
                    <div className="text-sm font-semibold text-zinc-200">Privasi Terlindungi</div>
                    <div className="text-xs text-zinc-500 leading-relaxed max-w-[220px] mx-auto">Sesi peramban dikunci otomatis supaya aman di tempat umum.</div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div key={slideAktif} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <span className="inline-block px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.07] text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-3">
                {SHOWCASE_SLIDES[slideAktif].tag}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">{SHOWCASE_SLIDES[slideAktif].title}</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">{SHOWCASE_SLIDES[slideAktif].desc}</p>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex gap-1.5">
            {SHOWCASE_SLIDES.map((_, idx) => (
              <button key={idx} onClick={() => setSlideAktif(idx)} className={`h-1 rounded-full transition-all duration-300 ${idx === slideAktif ? 'w-6 bg-zinc-300' : 'w-1.5 bg-zinc-700'}`} />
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
            <h1 className="text-2xl font-bold tracking-tight">Selamat Datang Kembali</h1>
            <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5">
              Belum punya akun? <Link to="/register" className="text-sky-600 dark:text-sky-400 font-medium hover:underline">Daftar sekarang</Link>
            </p>
          </div>

          <AnimatePresence>
            {(pesanSukses || pesanFlash) && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 p-3 rounded-xl text-xs mb-4 flex items-center gap-2">
                <CheckCircle2 size={16} /> {pesanSukses || pesanFlash}
              </motion.div>
            )}
          </AnimatePresence>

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

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Email atau Username</label>
              <input
                type="text"
                required
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a22] border border-slate-300 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
                placeholder="Masukkan identitas kamu"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1a1a22] border border-slate-300 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" checked={ingatSaya} onChange={e => setIngatSaya(e.target.checked)} className="sr-only" />
                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${ingatSaya ? 'bg-sky-600 border-sky-500' : 'border-slate-300 dark:border-zinc-600 bg-transparent group-hover:border-slate-400 dark:group-hover:border-zinc-500'}`}>
                  {ingatSaya && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                </div>
                <span className="text-slate-600 dark:text-zinc-400 group-hover:text-slate-900 dark:group-hover:text-zinc-300 transition-colors">Ingat saya</span>
              </label>
              <button type="button" onClick={() => { setBukaModalReset(true); setErrorReset(null) }} className="text-sky-600 dark:text-sky-400 hover:underline font-medium">
                Lupa password?
              </button>
            </div>

            <motion.button whileTap={{ scale: 0.96 }} transition={SPRING} type="submit" className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-medium text-sm transition-all shadow-lg shadow-sky-600/20 dark:shadow-sky-500/20 mt-2">
              Masuk
            </motion.button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500 dark:text-zinc-500">
            Ada pertanyaan atau kendala? <Link to="/contact-us" className="text-sky-600 dark:text-sky-400 font-medium hover:underline">Hubungi Tim Kami (Contact Us)</Link>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {bukaModalReset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 dark:bg-black/60 backdrop-blur-sm p-4"
            onClick={tutupModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={SPRING}
              className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 shadow-2xl rounded-3xl p-6 sm:p-8 max-w-sm w-full text-slate-900 dark:text-white transition-colors duration-300"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Reset Password</h3>
                <button onClick={tutupModal} className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                  <X size={16} />
                </button>
              </div>

              <AnimatePresence>
                {errorReset && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, x: [-5, 5, -5, 5, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-start gap-2">
                    <AlertCircle size={14} className="text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                    <p className="text-xs text-red-600 dark:text-red-200">{errorReset}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {langkahReset === 1 && (
                <form onSubmit={handleLangkah1} className="space-y-4">
                  <p className="text-xs text-slate-500 dark:text-zinc-400">Masukkan email kamu yang terdaftar untuk memulai pemulihan sandi.</p>
                  <input type="email" required value={emailReset} onChange={e => setEmailReset(e.target.value)} placeholder="email@contoh.com" className="w-full p-3 rounded-xl bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-white/5 text-sm focus:outline-none focus:border-sky-500 transition-colors" />
                  <div className="flex gap-2 pt-1">
                    <button type="button" onClick={tutupModal} className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-sm font-medium hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors">Batal</button>
                    <motion.button whileTap={{ scale: 0.96 }} transition={SPRING} type="submit" className="flex-1 py-2.5 rounded-xl bg-sky-600 dark:bg-sky-500 text-white text-sm font-medium hover:bg-sky-500 dark:hover:bg-sky-400 transition-colors">Lanjut</motion.button>
                  </div>
                </form>
              )}

              {langkahReset === 2 && (
                <form onSubmit={handleLangkah2} className="space-y-4">
                  <p className="text-xs text-slate-500 dark:text-zinc-400">Kode verifikasi telah dikirim ke email kamu.</p>
                  <input type="text" required maxLength={6} value={inputOtp} onChange={e => setInputOtp(e.target.value)} placeholder="------" className="w-full p-3 text-center tracking-widest font-mono text-lg rounded-xl bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-white/5 focus:border-sky-500 focus:outline-none transition-colors" />
                  <span className="text-[11px] text-amber-500 font-mono tracking-widest block mt-2 select-all text-center">
                    {/* Simulasi OTP tertutup agar alur QA tidak buntu. */}
                    (Simulasi Kode Dev: {otpAktifDev})
                  </span>
                  <motion.button whileTap={{ scale: 0.96 }} transition={SPRING} type="submit" className="w-full py-2.5 rounded-xl bg-sky-600 dark:bg-sky-500 text-white text-sm font-medium hover:bg-sky-500 dark:hover:bg-sky-400 transition-colors">Verifikasi</motion.button>
                </form>
              )}

              {langkahReset === 3 && (
                <form onSubmit={handleSimpanSandiBaru} className="space-y-3">
                  <p className="text-xs text-slate-500 dark:text-zinc-400">Buat password baru untuk akun kamu.</p>
                  <input type="password" required placeholder="Password baru" value={sandiBaru} onChange={e => setSandiBaru(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-white/5 text-sm focus:outline-none focus:border-sky-500 transition-colors" />
                  <input type="password" required placeholder="Konfirmasi password baru" value={konfirmSandi} onChange={e => setKonfirmSandi(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-white/5 text-sm focus:outline-none focus:border-sky-500 transition-colors" />
                  <motion.button whileTap={{ scale: 0.96 }} transition={SPRING} type="submit" className="w-full mt-2 py-2.5 rounded-xl bg-emerald-600 dark:bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-500 dark:hover:bg-emerald-400 transition-colors">Simpan Password</motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

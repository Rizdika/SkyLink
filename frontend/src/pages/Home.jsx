import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { WifiOff, Radio, Zap, HelpCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 400, damping: 30 }

const formatJamDigital = (totalDetik) => {
  const s = Math.max(0, Math.floor(Number(totalDetik) || 0))
  const jam   = Math.floor(s / 3600)
  const menit = Math.floor((s % 3600) / 60)
  const detik = s % 60
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(jam)} : ${pad(menit)} : ${pad(detik)}`
}

export default function Home() {
  const { user, activeVoucher, resetVoucher } = useApp()
  const navigate = useNavigate()
  const [detikBerjalan, setDetikBerjalan] = useState(0)
  const [jamWIB, setJamWIB] = useState('')

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      navigate('/admin', { replace: true })
    }
  }, [user, navigate])

  useEffect(() => {
    if (!activeVoucher?.aktifSampai) return
    const hitung = () => {
      const sisa = Math.max(0, Math.floor((activeVoucher.aktifSampai - Date.now()) / 1000))
      setDetikBerjalan(sisa)
      if (sisa <= 0) resetVoucher()
    }
    hitung()
    const tick = setInterval(hitung, 1000)
    return () => clearInterval(tick)
  }, [activeVoucher, resetVoucher])

  useEffect(() => {
    const updateJam = () => setJamWIB(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Jakarta' }))
    updateJam()
    const t = setInterval(updateJam, 1000)
    return () => clearInterval(t)
  }, [])

  const totalTransaksi = user?.history?.length || 0

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Hai, {user?.username || 'Teman'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Siap berselancar di internet hari ini?
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] shadow-sm">
          <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-semibold uppercase tracking-widest">WIB</span>
          <span className="font-mono text-sm tabular-nums">{jamWIB}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <div className="lg:col-span-8">
          {!activeVoucher ? (
            <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 sm:p-10 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[260px] shadow-xl">
              <div className="absolute top-6 right-6 opacity-[0.04] pointer-events-none">
                <WifiOff size={140} strokeWidth={1} />
              </div>
              <div className="relative z-10 flex flex-col items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/[0.08] flex items-center justify-center">
                  <WifiOff size={24} className="text-slate-400 dark:text-zinc-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Kamu belum terhubung ke jaringan.</h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed max-w-md">
                    Pilih paket internet yang sesuai kebutuhanmu, selesaikan pembayaran, dan langsung nikmati koneksi Wi-Fi berkecepatan tinggi.
                  </p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING}
                  onClick={() => navigate('/paket')}
                  className="mt-2 px-6 py-3 bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-medium text-sm rounded-xl shadow-lg shadow-sky-600/20 dark:shadow-sky-500/20 transition-colors"
                >
                  Beli Paket Sekarang
                </motion.button>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-sky-500/10 via-white dark:via-[#111116] to-white dark:to-[#111116] border border-sky-500/30 p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.08),transparent_60%)] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.7)]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">Koneksi Terhubung</span>
                  </div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono">Server Purwakarta-01</span>
                </div>

                <div className="flex flex-col items-center py-4">
                  <p className="text-4xl sm:text-6xl font-mono font-black text-sky-600 dark:text-sky-400 tracking-tight my-6 tabular-nums">
                    {formatJamDigital(detikBerjalan)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-500 mb-1">Sisa waktu aktif</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <Radio size={14} className="text-sky-500" />
                    <span className="text-xs text-slate-500 dark:text-zinc-400 font-mono">Token: {activeVoucher.token}</span>
                  </div>
                  <button
                    onClick={resetVoucher}
                    className="text-[11px] text-slate-400 dark:text-zinc-500 hover:text-red-500 dark:hover:text-red-400 font-medium transition-colors"
                  >
                    Putuskan Koneksi
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">

          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 flex items-center justify-center">
                <Zap size={16} className="text-sky-500" />
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">Statistik Kamu</span>
            </div>
            <p className="text-4xl font-bold tabular-nums">{totalTransaksi}</p>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1.5">
              {totalTransaksi === 0 ? 'Belum ada paket yang pernah dibeli.' : 'Paket pernah dibeli'}
            </p>
          </div>

          <div className="bg-sky-50 dark:bg-sky-500/5 border border-sky-200 dark:border-sky-500/15 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 flex items-center justify-center">
                <HelpCircle size={16} className="text-sky-500" />
              </div>
              <span className="text-xs font-medium text-sky-700 dark:text-sky-400">Bantuan Cepat</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed mb-3">
              Mengalami kendala koneksi? Cek solusi cepat di menu Akun Saya.
            </p>
            <Link to="/profil" className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline">
              Buka Akun Saya →
            </Link>
          </div>

        </div>
      </div>
    </motion.div>
  )
}

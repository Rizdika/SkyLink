import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, ScanLine, Wallet } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 400, damping: 30 }

const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka)

export default function Pembayaran() {
  const { transaksiDraft, aktivasiVoucherSukses } = useApp()
  const navigate = useNavigate()
  
  const [langkah, setLangkah] = useState(1)
  const [metodeTerpilih, setMetodeTerpilih] = useState('QRIS')

  useEffect(() => {
    if (!transaksiDraft) {
      navigate('/paket')
    }
  }, [transaksiDraft, navigate])

  const tanganiSelesaiDev = () => {
    aktivasiVoucherSukses(metodeTerpilih)
    setLangkah(3)
  }

  if (!transaksiDraft) return null

  const renderLangkah1 = () => (
    <motion.div 
      key="langkah1"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={SPRING}
      className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-10 rounded-3xl max-w-xl mx-auto w-full shadow-xl"
    >
      <h2 className="text-2xl font-bold tracking-tight mb-8">Pilih Metode</h2>
      
      <div className="bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/[0.06] rounded-2xl p-6 mb-8 flex justify-between items-center">
        <div>
          <p className="text-xs text-slate-500 dark:text-zinc-500 font-semibold uppercase tracking-widest mb-1">Paket Akses</p>
          <p className="text-lg font-bold">{transaksiDraft.nama}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 dark:text-zinc-500 font-semibold uppercase tracking-widest mb-1">Tagihan</p>
          <p className="text-2xl font-extrabold text-sky-600 dark:text-sky-400">{formatRupiah(transaksiDraft.harga)}</p>
        </div>
      </div>

      <div className="space-y-3 mb-10">
        {['QRIS', 'DANA', 'OVO', 'GoPay', 'ShopeePay'].map(m => (
          <label 
            key={m} 
            className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
              metodeTerpilih === m 
                ? 'bg-sky-50 dark:bg-sky-500/10 border-sky-300 dark:border-sky-500/50 shadow-sm' 
                : 'bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.06]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-slate-200 dark:border-white/5">
                <Wallet size={18} className={metodeTerpilih === m ? 'text-sky-500' : 'text-slate-400 dark:text-zinc-500'} />
              </div>
              <span className={`font-semibold ${metodeTerpilih === m ? 'text-sky-700 dark:text-sky-200' : 'text-slate-600 dark:text-zinc-300'}`}>{m}</span>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
              metodeTerpilih === m ? 'border-sky-500' : 'border-slate-300 dark:border-zinc-600'
            }`}>
              {metodeTerpilih === m && <motion.div layoutId="radioGlow" className="w-2.5 h-2.5 rounded-full bg-sky-500" />}
            </div>
          </label>
        ))}
      </div>

      <motion.button 
        whileTap={{ scale: 0.96 }}
        transition={SPRING}
        onClick={() => metodeTerpilih === 'QRIS' ? setLangkah(2) : alert('Gunakan QRIS untuk demo ini.')}
        className="w-full py-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl shadow-lg shadow-sky-500/20 transition-colors"
      >
        Lanjutkan Pembayaran
      </motion.button>
    </motion.div>
  )

  const renderLangkah2 = () => (
    <motion.div 
      key="langkah2"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={SPRING}
      className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-10 rounded-3xl max-w-lg mx-auto w-full text-center shadow-xl"
    >
      <h2 className="text-2xl font-bold tracking-tight mb-2">Pindai QRIS</h2>
      <p className="text-sm text-slate-500 dark:text-zinc-400 mb-6">Buka aplikasi mobile banking atau e-Wallet Anda.</p>

      <div className="inline-block relative">
        <div className="absolute inset-0 bg-sky-500/20 rounded-2xl blur-xl animate-pulse" />
        <img 
          src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=SKYLINK-PAY-${transaksiDraft?.nama}`} 
          className="p-3 bg-white rounded-2xl mx-auto my-6 shadow-2xl relative z-10" 
          alt="QRIS" 
        />
      </div>

      <div className="flex flex-col items-center gap-1 mb-8">
        <p className="text-xs text-slate-500 dark:text-zinc-500 font-bold uppercase tracking-widest">Waktu Tersisa</p>
        <p className="font-mono text-3xl font-extrabold text-amber-500 dark:text-amber-400 animate-pulse">
          14:59
        </p>
      </div>

      <div className="flex items-center justify-between w-full mt-4 border-t border-slate-200 dark:border-white/5 pt-6">
        <button 
          onClick={() => navigate('/paket')}
          className="px-6 py-3 text-sm font-semibold text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          Batal
        </button>
        <button 
          onClick={tanganiSelesaiDev}
          className="px-6 py-3 border border-dashed border-amber-500/50 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 hover:border-amber-500 text-xs font-bold rounded-xl transition-all flex items-center gap-2"
        >
          <ScanLine size={14} />
          [Dev] Simulasikan Sukses
        </button>
      </div>
    </motion.div>
  )

  const renderLangkah3 = () => (
    <motion.div 
      key="langkah3"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={SPRING}
      className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-12 rounded-[2.5rem] max-w-md mx-auto w-full text-center flex flex-col items-center shadow-xl"
    >
      <div className="relative mb-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ ...SPRING, duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 bg-emerald-500/20 rounded-full blur-[30px]"
        />
        <div className="bg-emerald-50 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/50 p-6 rounded-full mx-auto w-24 h-24 flex items-center justify-center shadow-lg relative z-10">
          <CheckCircle2 size={48} strokeWidth={2.5} />
        </div>
      </div>

      <h2 className="text-3xl font-bold tracking-tight mb-2">Pembayaran Berhasil!</h2>
      <p className="text-sm text-slate-500 dark:text-zinc-400 mb-10 leading-relaxed">Voucher internet kamu sudah diaktifkan ke dalam sistem dan siap digunakan sekarang.</p>

      <motion.button 
        whileTap={{ scale: 0.95 }}
        transition={SPRING}
        onClick={() => navigate('/')}
        className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-colors"
      >
        Masuk ke Dashboard
      </motion.button>
    </motion.div>
  )

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-10">
      <AnimatePresence mode="wait">
        {langkah === 1 && renderLangkah1()}
        {langkah === 2 && renderLangkah2()}
        {langkah === 3 && renderLangkah3()}
      </AnimatePresence>
    </div>
  )
}

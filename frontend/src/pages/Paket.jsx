import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 400, damping: 30 }

const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka)

export default function Paket() {
  const { daftarPaket, pilihPaket } = useApp()
  const navigate = useNavigate()
  const [tabDurasi, setTabDurasi] = useState('jam')

  const paketDifilter = daftarPaket.filter(p => p.tipe === tabDurasi)

  const tanganiBeli = (paket) => {
    pilihPaket(paket)
    navigate('/pembayaran')
  }

  const tabs = [
    { key: 'jam', label: 'Paket Jam' },
    { key: 'hari', label: 'Paket Harian' }
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-5xl mx-auto">

      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Pilih Paket Internet</h1>
        <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5 max-w-md">
          Koneksi cepat tanpa batasan kuota (Unlimited). Aktif instan setelah pembayaran.
        </p>
      </div>

      <div className="bg-slate-200 dark:bg-[#121215] p-1 rounded-xl inline-flex gap-1 border border-slate-300 dark:border-white/10 mb-8 relative">
        {tabs.map(tab => {
          const aktif = tabDurasi === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setTabDurasi(tab.key)}
              className={`relative px-6 py-2 text-xs font-semibold rounded-lg transition-colors z-10 ${
                aktif ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300'
              }`}
            >
              {aktif && (
                <motion.div
                  layoutId="pillPaket"
                  transition={SPRING}
                  className="absolute inset-0 bg-white dark:bg-white/10 rounded-lg shadow-sm z-0"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {paketDifilter.map((paket, i) => {
          const isPopuler = paket.nama === '3 Jam' || paket.nama === '24 Jam'

          return (
            <motion.div
              key={paket.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`flex flex-col justify-between p-8 rounded-3xl shadow-xl relative ${
                isPopuler
                  ? 'bg-white dark:bg-[#16161d] border border-sky-300 dark:border-sky-500/40 shadow-2xl overflow-hidden'
                  : 'bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08]'
              }`}
            >
              {isPopuler && (
                <span className="absolute top-6 right-6 bg-sky-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  Paling Populer
                </span>
              )}

              <div className="mb-8 mt-1">
                <h3 className="text-lg font-bold tracking-tight mb-1">Paket {paket.nama}</h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500">
                  Akses penuh selama {paket.nama.toLowerCase()} tanpa batasan kuota.
                </p>
                <div className="flex items-baseline gap-1 mt-5">
                  <span className="text-3xl font-extrabold tracking-tight">{formatRupiah(paket.harga)}</span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.96 }}
                transition={SPRING}
                onClick={() => tanganiBeli(paket)}
                className={`w-full py-3 px-4 rounded-xl text-sm transition-all ${
                  isPopuler
                    ? 'bg-sky-600 hover:bg-sky-500 text-white font-semibold shadow-lg shadow-sky-500/20'
                    : 'bg-slate-100 dark:bg-white/[0.05] hover:bg-slate-200 dark:hover:bg-white/[0.1] text-slate-700 dark:text-zinc-200 font-medium border border-slate-300 dark:border-white/10'
                }`}
              >
                Pilih Paket
              </motion.button>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

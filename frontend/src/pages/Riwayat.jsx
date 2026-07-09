import { motion } from 'framer-motion'
import { Archive, Printer } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

export default function Riwayat() {
  const { user } = useApp()
  const navigate = useNavigate()

  const history = user?.history || []

  const formatRupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-4xl mx-auto relative">
      <div className="print:hidden">
        <div className="mb-10">
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">Riwayat Pembelian</h1>
          <p className="text-slate-500 dark:text-zinc-400 text-sm">Daftar transaksi dan struk akses internet kamu.</p>
        </div>

        {history.length === 0 ? (
          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-16 rounded-3xl text-center max-w-2xl mx-auto flex flex-col items-center shadow-sm">
            <Archive size={64} className="text-slate-300 dark:text-zinc-600 mb-6" strokeWidth={1.5} />
            <h2 className="text-xl font-bold tracking-tight mb-2">Belum ada riwayat pembelian.</h2>
            <p className="text-slate-500 dark:text-zinc-400 text-sm max-w-sm mb-8">
              Kamu belum pernah membeli paket internet. Yuk, pilih paket yang sesuai dengan kebutuhanmu.
            </p>
            <motion.button whileTap={{ scale: 0.96 }} transition={SPRING} onClick={() => navigate('/paket')} className="px-8 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl shadow-lg shadow-sky-600/20 transition-all">
              Beli Paket Sekarang
            </motion.button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING, delay: idx * 0.05 }}
                className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <h3 className="font-bold text-lg">{item.paket}</h3>
                  <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1 flex items-center gap-2">
                    <span>{item.tanggal}</span>
                    <span>•</span>
                    <span className="font-mono">{item.id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-extrabold text-lg tabular-nums">{formatRupiah(item.nominal)}</span>
                  <button onClick={() => window.print()} className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-zinc-300 transition-colors">
                    <Printer size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* PRINT PORTAL (Hanya Terlihat Saat Dicetak) */}
      <div className="hidden print:block print:absolute print:inset-0 print:bg-white print:text-black print:p-8 print:z-50 font-mono">
        <div className="text-center border-b-2 border-black pb-4 mb-4">
          <h1 className="text-2xl font-bold uppercase">SkyLink Wi-Fi</h1>
          <p className="text-sm">Bukti Pembelian Akses Internet</p>
        </div>
        <div className="space-y-2 text-sm">
          <p><strong>Waktu:</strong> {new Date().toLocaleString('id-ID')}</p>
          <p><strong>Pelanggan:</strong> {user?.username || 'Guest'}</p>
          <p><strong>Status:</strong> <span className="font-bold">LUNAS</span></p>
        </div>
        <div className="border-t-2 border-black border-dashed mt-6 pt-4 text-center text-xs">
          <p>Simpan struk ini sebagai bukti pembayaran yang sah.</p>
          <p>Terima kasih telah menggunakan SkyLink.</p>
        </div>
      </div>
    </motion.div>
  )
}

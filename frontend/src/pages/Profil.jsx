import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, CheckCircle, ChevronDown, MessageSquare, Send, Loader2, ShieldCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

const faqData = [
  {
    tanya: 'Bagaimana cara mengaktifkan koneksi?',
    jawab: 'Pilih menu Beli Paket, selesaikan pembayaran, dan jaringan akan otomatis terbuka tanpa perlu login ulang.'
  },
  {
    tanya: 'Apakah ada batasan kuota (FUP)?',
    jawab: 'Tidak ada. Seluruh paket SkyLink bersifat Unlimited (tanpa batas kuota) selama durasi waktu masih aktif.'
  },
  {
    tanya: 'Koneksi saya tiba-tiba terputus.',
    jawab: 'Pastikan durasi paket belum habis di halaman Beranda. Jika masih aktif, coba putuskan sambungan Wi-Fi di perangkat, lalu sambungkan kembali.'
  }
]

export default function Profil() {
  const { user, logout, buatLaporanUser, perbaruiProfil } = useApp()
  
  const [username, setUsername] = useState('')
  const [foto, setFoto] = useState('')
  const [passwordBaru, setPasswordBaru] = useState('')
  const [konfirmasi, setKonfirmasi] = useState('')
  const [loadingSimpan, setLoadingSimpan] = useState(false)
  const [suksesSimpan, setSuksesSimpan] = useState(false)

  useEffect(() => {
    if (user) {
      setUsername(user.username || '')
      setFoto(user.foto || '')
    }
  }, [user])

  const [toast, setToast] = useState(false)
  const [toastPesan, setToastPesan] = useState('')
  const [bukaFaq, setBukaFaq] = useState(null)

  const [kategori, setKategori] = useState('Masalah Koneksi')
  const [deskripsi, setDeskripsi] = useState('')
  const [loadingLapor, setLoadingLapor] = useState(false)
  const [suksesLapor, setSuksesLapor] = useState(false)

  const handleSimpan = async (e) => {
    e.preventDefault()
    if (!username.trim()) {
      setToastPesan('Username tidak boleh kosong!')
      setToast(true)
      setTimeout(() => setToast(false), 3500)
      return
    }
    if (passwordBaru) {
      if (passwordBaru !== konfirmasi) {
        setToastPesan('Konfirmasi sandi tidak cocok!')
        setToast(true)
        setTimeout(() => setToast(false), 3500)
        return
      }
    }
    setLoadingSimpan(true)
    try {
      perbaruiProfil(username, passwordBaru, foto)
      setLoadingSimpan(false)
      setSuksesSimpan(true)
      setToastPesan('Profil berhasil diperbarui!')
      setToast(true)
      setPasswordBaru('')
      setKonfirmasi('')
      setTimeout(() => {
        setSuksesSimpan(false)
        setToast(false)
      }, 4000)
    } catch (err) {
      setLoadingSimpan(false)
      setToastPesan(err.message || 'Gagal memperbarui profil.')
      setToast(true)
      setTimeout(() => setToast(false), 3500)
    }
  }

  const handleLaporKendala = async (e) => {
    e.preventDefault()
    if (!deskripsi.trim()) return

    setLoadingLapor(true)
    setSuksesLapor(false)

    try {
      await buatLaporanUser(kategori, deskripsi)
      setLoadingLapor(false)
      setSuksesLapor(true)
      setToastPesan("Laporan berhasil dikirim ke Admin Kelompok 5!")
      setToast(true)
      setDeskripsi('')

      setTimeout(() => {
        setSuksesLapor(false)
        setToast(false)
      }, 5000)
    } catch (err) {
      setLoadingLapor(false)
      setToastPesan("Gagal mengirim laporan. Silakan coba lagi.")
      setToast(true)
      setTimeout(() => setToast(false), 4000)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-5xl mx-auto relative">
      {/* Toast Notification Global dengan React Portal agar tidak terkena CSS Transform Container */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.9 }}
              transition={SPRING}
              className="fixed bottom-8 right-8 z-[99999] flex items-center gap-3 px-6 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold shadow-2xl border border-white/10 dark:border-slate-800"
            >
              <CheckCircle size={20} className="text-emerald-400 dark:text-emerald-600 shrink-0" />
              <span>{toastPesan}</span>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">Akun Saya</h1>
        <p className="text-slate-500 dark:text-zinc-400 text-sm">Kelola keamanan profil dan temukan jawaban dari pertanyaan populer.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-4 bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl text-center shadow-xl flex flex-col justify-between h-fit">
          <div className="flex flex-col items-center">
            {user?.foto ? (
              <img
                src={user.foto}
                alt={user.username}
                className="w-24 h-24 rounded-full object-cover mb-6 border-2 border-sky-500 shadow-lg shadow-sky-500/20"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-4xl font-bold text-white mb-6 shadow-lg shadow-sky-500/20">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <h2 className="text-xl font-bold tracking-tight">{user?.username || 'Pengguna'}</h2>
            <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1 mb-4">{user?.email}</p>
            <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
              {user?.role === 'ADMIN' ? 'Administrator' : 'Member Aktif'}
            </span>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-all mt-10"
          >
            <LogOut size={16} />
            Keluar dari Akun
          </button>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-8">
          
          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Pengaturan Profil & Keamanan</h3>
              {suksesSimpan && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                  <ShieldCheck size={14} /> Tersimpan
                </span>
              )}
            </div>
            <form onSubmit={handleSimpan} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Username</label>
                  <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors" placeholder="Username" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Email (Tidak dapat diubah)</label>
                  <input type="email" value={user?.email || ''} disabled className="w-full bg-slate-100 dark:bg-[#121217] border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm cursor-not-allowed text-slate-400 dark:text-zinc-500 focus:outline-none" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Tautan URL Foto Profil</label>
                  <input type="text" value={foto} onChange={e => setFoto(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors" placeholder="https://contoh.com/foto.jpg" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Password Baru</label>
                  <input type="password" value={passwordBaru} onChange={e => setPasswordBaru(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors" placeholder="Ketik sandi baru (kosongkan jika tidak ingin diubah)" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Konfirmasi Sandi</label>
                  <input type="password" value={konfirmasi} onChange={e => setKonfirmasi(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors" placeholder="Ulangi sandi baru" />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING}
                  type="submit"
                  disabled={loadingSimpan}
                  className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
                >
                  {loadingSimpan && <Loader2 size={16} className="animate-spin" />}
                  <span>{loadingSimpan ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
                </motion.button>
              </div>
            </form>
          </div>

          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-sm">
            <h3 className="text-lg font-bold mb-6">Pertanyaan Populer (FAQ)</h3>
            <div className="space-y-3">
              {faqData.map((item, idx) => {
                const terbuka = bukaFaq === idx
                return (
                  <div key={idx} className="border border-slate-200 dark:border-white/[0.05] rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#1a1a22]/50">
                    <button onClick={() => setBukaFaq(terbuka ? null : idx)} className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-100 dark:hover:bg-white/[0.02] transition-colors">
                      <span className="text-sm font-semibold">{item.tanya}</span>
                      <motion.div animate={{ rotate: terbuka ? 180 : 0 }} transition={SPRING}>
                        <ChevronDown size={18} className="text-slate-400 dark:text-zinc-500" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {terbuka && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={SPRING}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-slate-500 dark:text-zinc-400 leading-relaxed border-t border-slate-200 dark:border-white/5 pt-4 mt-1">
                            {item.jawab}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Laporkan Kendala</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">Tim teknis Kelompok 5 siap membantu kendala koneksi kamu.</p>
              </div>
            </div>

            <AnimatePresence>
              {suksesLapor && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={SPRING}
                  className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-start gap-3 text-emerald-800 dark:text-emerald-200 overflow-hidden"
                >
                  <CheckCircle size={20} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold">Laporan Berhasil Terkirim!</h4>
                    <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5 leading-relaxed">
                      Pesan Anda telah masuk ke Dasbor Monitoring Admin Kelompok 5. Tim teknis akan segera menindaklanjuti kendala jaringan Anda.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleLaporKendala} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Kategori Kendala</label>
                <select
                  value={kategori}
                  onChange={e => setKategori(e.target.value)}
                  disabled={loadingLapor}
                  className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors disabled:opacity-50"
                >
                  <option value="Masalah Koneksi">Masalah Koneksi</option>
                  <option value="Gagal Aktivasi Voucer">Gagal Aktivasi Voucer</option>
                  <option value="Masalah Akun/Pembayaran">Masalah Akun/Pembayaran</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Deskripsi Detail</label>
                <textarea
                  rows="3"
                  value={deskripsi}
                  onChange={e => setDeskripsi(e.target.value)}
                  disabled={loadingLapor}
                  placeholder="Jelaskan detail kendala (misal: kode voucher atau waktu kejadian)..."
                  className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none disabled:opacity-50"
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING}
                  type="submit"
                  disabled={loadingLapor || !deskripsi.trim()}
                  className="px-6 py-3 bg-sky-600 hover:bg-sky-500 disabled:bg-sky-600/50 text-white text-sm font-semibold rounded-xl shadow-lg shadow-sky-500/20 transition-all flex items-center gap-2 disabled:cursor-not-allowed"
                >
                  {loadingLapor ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Mengirim Laporan...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Kirim Laporan</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </motion.div>
  )
}

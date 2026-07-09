import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wifi, Plus, Edit2, Trash2, X, Tag, DollarSign, Clock, HelpCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

export default function AdminPackages() {
  const { daftarPaket, tambahPaket, editPaket, hapusPaket } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPackage, setEditingPackage] = useState(null)

  const [nama, setNama] = useState('')
  const [harga, setHarga] = useState('')
  const [tipe, setTipe] = useState('jam')
  const [durasiJam, setDurasiJam] = useState('')
  const [errorModal, setErrorModal] = useState('')

  const handleOpenAdd = () => {
    setEditingPackage(null)
    setNama('')
    setHarga('')
    setTipe('jam')
    setDurasiJam('')
    setErrorModal('')
    setIsModalOpen(true)
  }

  const handleOpenEdit = (pkg) => {
    setEditingPackage(pkg)
    setNama(pkg.nama || '')
    setHarga(pkg.harga || '')
    setTipe(pkg.tipe || 'jam')
    setDurasiJam(pkg.durasiJam || '')
    setErrorModal('')
    setIsModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorModal('')

    if (!nama.trim()) {
      setErrorModal('Nama paket tidak boleh kosong.')
      return
    }
    if (!harga || Number(harga) <= 0) {
      setErrorModal('Harga paket harus lebih besar dari 0.')
      return
    }
    if (!durasiJam || Number(durasiJam) <= 0) {
      setErrorModal('Durasi paket (jam) harus lebih besar dari 0.')
      return
    }

    try {
      if (editingPackage) {
        editPaket(editingPackage.id, nama, harga, tipe, durasiJam)
      } else {
        tambahPaket(nama, harga, tipe, durasiJam)
      }
      setIsModalOpen(false)
    } catch (err) {
      setErrorModal(err.message || 'Gagal menyimpan paket.')
    }
  }

  const handleDelete = (pkgId) => {
    if (confirm('Apakah Anda yakin ingin menghapus paket internet ini?')) {
      hapusPaket(pkgId)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-5xl mx-auto space-y-10">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
              <Wifi size={12} />
              Billing Packages
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Manajemen Paket Internet</h1>
          <p className="text-slate-500 dark:text-zinc-400 text-sm mt-1">Konfigurasikan pilihan paket internet Hotspot yang tersedia untuk dibeli oleh pengguna.</p>
        </div>
        <div>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
          >
            <Plus size={16} />
            <span>Tambah Paket Baru</span>
          </motion.button>
        </div>
      </div>

      {/* Table section */}
      <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] rounded-3xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                <th className="py-4 px-6">No</th>
                <th className="py-4 px-6">Nama Paket</th>
                <th className="py-4 px-6">Harga</th>
                <th className="py-4 px-6">Kategori Durasi</th>
                <th className="py-4 px-6">Durasi (Jam)</th>
                <th className="py-4 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/[0.05] text-sm">
              {daftarPaket?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 dark:text-zinc-600 font-mono text-xs">
                    Belum ada paket internet terdaftar. Klik tombol Tambah Paket Baru untuk memulai.
                  </td>
                </tr>
              ) : (
                daftarPaket.map((pkg, idx) => (
                  <tr key={pkg.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-mono text-xs text-slate-400 dark:text-zinc-500">{idx + 1}</td>
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{pkg.nama}</td>
                    <td className="py-4 px-6 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      Rp {pkg.harga?.toLocaleString('id-ID')}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        pkg.tipe === 'jam'
                          ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                          : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                      }`}>
                        {pkg.tipe === 'jam' ? 'Jam-jaman' : 'Harian / Mingguan'}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono font-bold text-slate-700 dark:text-zinc-300">
                      {pkg.durasiJam} Jam
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(pkg)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-zinc-400 transition-colors"
                          title="Edit Paket"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(pkg.id)}
                          className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/10 transition-colors"
                          title="Hapus Paket"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Popup Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={SPRING}
              className="relative w-full max-w-md bg-white dark:bg-[#111115] border border-slate-200 dark:border-white/[0.08] rounded-3xl p-7 shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <Wifi className="text-sky-500" size={18} />
                  <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                    {editingPackage ? 'Ubah Paket Internet' : 'Tambah Paket Internet'}
                  </h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 dark:text-zinc-500 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {errorModal && (
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold">
                  {errorModal}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Tag size={13} />
                    Nama Paket
                  </label>
                  <input
                    type="text"
                    value={nama}
                    onChange={e => setNama(e.target.value)}
                    placeholder="Contoh: 12 Jam Premium"
                    className="w-full bg-slate-50 dark:bg-[#181820] border border-slate-300 dark:border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <DollarSign size={13} />
                    Harga Paket (Rupiah)
                  </label>
                  <input
                    type="number"
                    value={harga}
                    onChange={e => setHarga(e.target.value)}
                    placeholder="Contoh: 15000"
                    className="w-full bg-slate-50 dark:bg-[#181820] border border-slate-300 dark:border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                      <HelpCircle size={13} />
                      Kategori Durasi
                    </label>
                    <select
                      value={tipe}
                      onChange={e => setTipe(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-[#181820] border border-slate-300 dark:border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                    >
                      <option value="jam">Jam-jaman</option>
                      <option value="hari">Harian/Mingguan</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                      <Clock size={13} />
                      Durasi (Jam)
                    </label>
                    <input
                      type="number"
                      value={durasiJam}
                      onChange={e => setDurasiJam(e.target.value)}
                      placeholder="Contoh: 12"
                      className="w-full bg-slate-50 dark:bg-[#181820] border border-slate-300 dark:border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4 gap-3 border-t border-slate-100 dark:border-white/5 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-zinc-300 text-xs font-bold transition-all cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    {editingPackage ? 'Simpan Perubahan' : 'Buat Paket'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

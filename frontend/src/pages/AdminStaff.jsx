import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Plus, Edit2, Trash2, ShieldAlert, X, Mail, User, Shield, Image, KeyRound } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

export default function AdminStaff() {
  const { systemUsers, tambahSystemUser, editSystemUser, hapusSystemUser } = useApp()
  const [isModalBuka, setIsModalBuka] = useState(false)
  const [staffEdit, setStaffEdit] = useState(null)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('MODERATOR')
  const [foto, setFoto] = useState('')
  const [errorModal, setErrorModal] = useState('')

  const handleBukaTambah = () => {
    setStaffEdit(null)
    setUsername('')
    setEmail('')
    setPassword('')
    setRole('MODERATOR')
    setFoto('')
    setErrorModal('')
    setIsModalBuka(true)
  }

  const handleBukaEdit = (st) => {
    setStaffEdit(st)
    setUsername(st.username || '')
    setEmail(st.email || '')
    setPassword('') 
    setRole(st.role || 'MODERATOR')
    setFoto(st.foto || '')
    setErrorModal('')
    setIsModalBuka(true)
  }

  const handleSimpan = (e) => {
    e.preventDefault()
    setErrorModal('')

    if (!username.trim() || !email.trim()) {
      setErrorModal('Nama pengguna dan Email harus diisi!')
      return
    }

    try {
      if (staffEdit) {
        editSystemUser(staffEdit.id, username, email, password, role, foto)
      } else {
        if (!password) {
          setErrorModal('Sandi harus diisi untuk staff baru!')
          return
        }
        tambahSystemUser(username, email, password, role, foto)
      }
      setIsModalBuka(false)
    } catch (err) {
      setErrorModal(err.message || 'Terjadi kesalahan saat menyimpan.')
    }
  }

  const handleHapus = (id, uName) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus staff "${uName}"?`)) {
      try {
        hapusSystemUser(id)
      } catch (err) {
        alert(err.message)
      }
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-6xl mx-auto space-y-8 relative">
      
      {/* Header Halaman */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-500 font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 w-fit">
              <ShieldAlert size={12} />
              System Root Only
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Manajemen Admin & Moderator</h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">Kelola data login, peran akses, dan profil dari staff administrator SkyLink.</p>
        </div>

        {/* Tombol Add di atas tabel */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleBukaTambah}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold shadow-lg shadow-rose-500/20 transition-all self-start md:self-auto"
        >
          <Plus size={16} />
          <span>Tambah Staff</span>
        </motion.button>
      </div>

      {/* Card Tabel */}
      <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <Users className="text-rose-500" size={20} />
          <h2 className="text-xl font-bold tracking-tight">Daftar Akun Staff ({systemUsers?.length || 0})</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                <th className="pb-3 px-4 w-12 text-center">No</th>
                <th className="pb-3 px-4 w-20 text-center">Foto</th>
                <th className="pb-3 px-4">Username</th>
                <th className="pb-3 px-4">Email</th>
                <th className="pb-3 px-4">Role</th>
                <th className="pb-3 px-4 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/[0.05] text-sm">
              {!systemUsers || systemUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 dark:text-zinc-600 font-mono text-xs">
                    Belum ada data staff terdaftar.
                  </td>
                </tr>
              ) : (
                systemUsers.map((st, index) => {
                  const isAdmin = st.role === 'ADMIN'
                  return (
                    <tr key={st.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-4 text-center font-mono text-xs text-slate-400 dark:text-zinc-500">{index + 1}</td>
                      <td className="py-4 px-4 flex justify-center">
                        <img
                          src={st.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80'}
                          alt={st.username}
                          className="w-10 h-10 rounded-full object-cover bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10"
                        />
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-800 dark:text-zinc-200">{st.username}</td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-500 dark:text-zinc-400">{st.email}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                          isAdmin
                            ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                            : 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/20'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isAdmin ? 'bg-rose-500' : 'bg-indigo-500'}`} />
                          {st.role}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right space-x-2">
                        <motion.button
                          whileTap={{ scale: 0.94 }}
                          onClick={() => handleBukaEdit(st)}
                          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-zinc-400 inline-flex items-center justify-center transition-colors"
                          title="Ubah data staff"
                        >
                          <Edit2 size={13} />
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.94 }}
                          onClick={() => handleHapus(st.id, st.username)}
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/10 inline-flex items-center justify-center transition-colors"
                          title="Hapus staff"
                        >
                          <Trash2 size={13} />
                        </motion.button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog Form (Add / Edit) */}
      <AnimatePresence>
        {isModalBuka && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalBuka(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={SPRING}
              className="relative w-full max-w-lg bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-2xl flex flex-col gap-6 z-10"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Shield size={20} className="text-rose-500" />
                  <span>{staffEdit ? 'Ubah Data Staff' : 'Tambah Staff Baru'}</span>
                </h3>
                <button
                  onClick={() => setIsModalBuka(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 dark:text-zinc-500 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {errorModal && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold">
                  {errorModal}
                </div>
              )}

              <form onSubmit={handleSimpan} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <User size={13} /> Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="Masukkan nama pengguna"
                    className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Mail size={13} /> Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="contoh: staff@skylink.com"
                    className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <KeyRound size={13} /> Sandi
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder={staffEdit ? 'Kosongkan jika tidak ingin diubah' : 'Ketik sandi akun staff'}
                    className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                    required={!staffEdit}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Shield size={13} /> Peran Akses (Role)
                  </label>
                  <select
                    value={role}
                    onChange={e => setRole(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                  >
                    <option value="MODERATOR">MODERATOR (Akses Terbatas)</option>
                    <option value="ADMIN">ADMIN (Akses Penuh)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Image size={13} /> Tautan URL Foto Profil
                  </label>
                  <input
                    type="text"
                    value={foto}
                    onChange={e => setFoto(e.target.value)}
                    placeholder="https://contoh.com/foto.jpg"
                    className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setIsModalBuka(false)}
                    className="px-5 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-semibold transition-colors"
                  >
                    Batal
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold shadow-lg shadow-rose-500/10 transition-colors"
                  >
                    {staffEdit ? 'Simpan Perubahan' : 'Tambah Staff'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

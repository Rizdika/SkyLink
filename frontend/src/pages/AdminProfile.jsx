import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldAlert, LogOut, CheckCircle, Terminal, Key } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

const auditLogsMock = [
  { id: 'LOG-001', event: 'SYSTEM_STARTUP', details: 'SkyLink Radius Auth Service v3.4 initialized cleanly.', time: '00:00:12 WIB', level: 'INFO' },
  { id: 'LOG-002', event: 'ADMIN_LOGIN', details: 'Superuser authenticated via BCrypt hash match.', time: '05:40:10 WIB', level: 'INFO' },
  { id: 'LOG-003', event: 'RBAC_CHECK', details: 'Endpoint /api/v1/admin/reports accessed by ROLE_ADMIN.', time: '05:42:01 WIB', level: 'SEC' },
  { id: 'LOG-004', event: 'NODE_SYNC', details: 'MikroTik RouterOS API socket latency stable at 4ms.', time: '05:45:00 WIB', level: 'INFO' }
]

export default function AdminProfile() {
  const { user, logout, perbaruiProfil } = useApp()
  const [username, setUsername] = useState('')
  const [foto, setFoto] = useState('')
  const [passwordBaru, setPasswordBaru] = useState('')
  const [konfirmasi, setKonfirmasi] = useState('')
  const [toast, setToast] = useState(false)

  useEffect(() => {
    if (user) {
      setUsername(user.username || '')
      setFoto(user.foto || '')
    }
  }, [user])

  const handleSimpan = (e) => {
    e.preventDefault()
    if (!username.trim()) {
      alert('Username tidak boleh kosong.')
      return
    }
    if (passwordBaru) {
      if (passwordBaru !== konfirmasi) {
        alert('Sandi baru dan konfirmasi tidak cocok.')
        return
      }
    }
    try {
      perbaruiProfil(username, passwordBaru, foto)
      setToast(true)
      setTimeout(() => setToast(false), 3000)
      setPasswordBaru('')
      setKonfirmasi('')
    } catch (err) {
      alert(err.message || 'Gagal memperbarui profil admin.')
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-5xl mx-auto relative space-y-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={SPRING}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-200 text-sm font-semibold shadow-xl"
          >
            <CheckCircle size={18} className="text-emerald-500 dark:text-emerald-400 shrink-0" />
            <span>Kredensial root berhasil diperbarui</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-b border-slate-200 dark:border-white/[0.08] pb-6">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-500 font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
            <ShieldAlert size={12} />
            Root Privileges
          </span>
        </div>
        <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Pengaturan Keamanan Admin</h1>
        <p className="text-slate-500 dark:text-zinc-400 text-sm mt-1">Kelola kredensial superuser dan tinjau log audit keamanan sistem SkyLink.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-4 bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl text-center shadow-xl flex flex-col justify-between h-fit">
          <div className="flex flex-col items-center">
            {user?.foto ? (
              <img
                src={user.foto}
                alt={user.username}
                className="w-24 h-24 rounded-full object-cover mb-6 border-2 border-rose-500 shadow-lg shadow-rose-500/20"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-4xl font-bold text-white mb-6 shadow-lg shadow-rose-500/20">
                {user?.username?.charAt(0).toUpperCase() || 'S'}
              </div>
            )}
            <h2 className="text-xl font-bold tracking-tight">{user?.username || 'superuser'}</h2>
            <p className="text-sm font-mono text-slate-500 dark:text-zinc-400 mt-1 mb-4">{user?.email || 'admin@skylink.com'}</p>
            <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-rose-500/10 text-rose-500 border border-rose-500/20">
              {user?.role || 'SUPERUSER'}
            </span>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/5 space-y-3 text-left font-mono text-xs">
            <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400">
              <span>Auth Method</span>
              <span className="text-slate-900 dark:text-white font-bold">BCrypt + JWT</span>
            </div>
            <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400">
              <span>Session Mode</span>
              <span className="text-emerald-500 font-bold">Stateless Token</span>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-all mt-8"
          >
            <LogOut size={16} />
            Keluar dari Root
          </button>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-8">
          
          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Key className="text-rose-500" size={20} />
              <h3 className="text-lg font-bold">Pengaturan Profil & Keamanan Admin</h3>
            </div>
            <form onSubmit={handleSimpan} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Username Admin</label>
                  <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors" placeholder="Username" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Email Admin (Tidak dapat diubah)</label>
                  <input type="email" value={user?.email || 'admin@skylink.com'} disabled className="w-full bg-slate-100 dark:bg-[#121217] border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm cursor-not-allowed text-slate-400 dark:text-zinc-500 focus:outline-none" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Tautan URL Foto Profil</label>
                  <input type="text" value={foto} onChange={e => setFoto(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors" placeholder="https://contoh.com/foto.jpg" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Sandi Root Baru</label>
                  <input type="password" value={passwordBaru} onChange={e => setPasswordBaru(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors" placeholder="Ketik sandi baru (kosongkan jika tidak ingin diubah)" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Konfirmasi Sandi</label>
                  <input type="password" value={konfirmasi} onChange={e => setKonfirmasi(e.target.value)} className="w-full bg-slate-50 dark:bg-[#1a1a22] border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors" placeholder="Ulangi sandi baru" />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <motion.button whileTap={{ scale: 0.96 }} transition={SPRING} type="submit" className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-rose-500/20 transition-all">
                  Rotasi Kunci Akses
                </motion.button>
              </div>
            </form>
          </div>

          <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Terminal className="text-sky-500" size={20} />
                <h3 className="text-lg font-bold">Log Audit Keamanan (System Ledger)</h3>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-white/5 text-slate-400">
                Audit Trail
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {auditLogsMock.map(log => (
                <div key={log.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#16161e] border border-slate-200 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.level === 'SEC' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-sky-500/10 text-sky-500'
                    }`}>
                      {log.level}
                    </span>
                    <span className="text-slate-700 dark:text-zinc-300 font-semibold">{log.details}</span>
                  </div>
                  <span className="text-slate-400 dark:text-zinc-500 text-[11px]">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  )
}

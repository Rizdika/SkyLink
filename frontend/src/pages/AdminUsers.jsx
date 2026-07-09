import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, UserX, UserCheck, Search, ShieldAlert, Wifi, Calendar } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

export default function AdminUsers() {
  const { usersAdminList, toggleNonaktifkanUser } = useApp()
  const [keyword, setKeyword] = useState('')

  const filtered = (usersAdminList || []).filter(u =>
    u.username?.toLowerCase().includes(keyword.toLowerCase()) ||
    u.email?.toLowerCase().includes(keyword.toLowerCase()) ||
    u.id?.toLowerCase().includes(keyword.toLowerCase())
  )

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-6xl mx-auto space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-500 font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
              <ShieldAlert size={12} />
              Admin Control
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Manajemen Pengguna & Sesi</h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">Pantau keanggotaan SkyLink, kelola status akses, dan nonaktifkan pengguna jika diperlukan.</p>
        </div>

        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            placeholder="Cari ID, nama, atau email..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] text-sm focus:outline-none focus:border-sky-500 transition-colors"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="text-sky-500" size={20} />
            <h2 className="text-xl font-bold tracking-tight">Daftar Anggota Terdaftar ({filtered.length})</h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                <th className="pb-3 px-4">Member ID</th>
                <th className="pb-3 px-4">Informasi Pengguna</th>
                <th className="pb-3 px-4">Status Akun</th>
                <th className="pb-3 px-4">Voucer Aktif</th>
                <th className="pb-3 px-4">Tanggal Bergabung</th>
                <th className="pb-3 px-4 text-right">Kontrol Akses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/[0.05] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 dark:text-zinc-600 font-mono text-xs">
                    Pengguna tidak ditemukan.
                  </td>
                </tr>
              ) : (
                filtered.map(usr => {
                  const isSuspended = usr.status === 'SUSPENDED'
                  return (
                    <tr key={usr.id || usr.email} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-4 font-mono text-xs text-slate-400 dark:text-zinc-500">{usr.id || 'USR-REG'}</td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-base">{usr.username}</div>
                        <div className="text-xs text-slate-400 dark:text-zinc-500 font-mono mt-0.5">{usr.email}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                          isSuspended
                            ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                            : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isSuspended ? 'bg-rose-500' : 'bg-emerald-500 animate-pulse'}`} />
                          {isSuspended ? 'DINONAKTIFKAN' : 'AKTIF'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-xs font-medium inline-flex items-center gap-1.5">
                          <Wifi size={12} className={usr.voucher !== '-' ? 'text-sky-500' : 'text-slate-400'} />
                          {usr.voucher || '-'}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-400 dark:text-zinc-500">
                        <div className="inline-flex items-center gap-1.5">
                          <Calendar size={12} />
                          {usr.joined || '2026-06-28'}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <motion.button
                          whileTap={{ scale: 0.94 }}
                          onClick={() => toggleNonaktifkanUser(usr.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm ${
                            isSuspended
                              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20'
                              : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20'
                          }`}
                        >
                          {isSuspended ? (
                            <>
                              <UserCheck size={14} />
                              <span>Aktifkan Kembali</span>
                            </>
                          ) : (
                            <>
                              <UserX size={14} />
                              <span>Nonaktifkan Akun</span>
                            </>
                          )}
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

    </motion.div>
  )
}

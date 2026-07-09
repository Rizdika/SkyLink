import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldAlert, Users, Wifi, Ticket, CheckCircle2, Clock, Terminal, Activity, Unplug } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }

export default function AdminDashboard() {
  const { laporanList, selesaikanLaporanAdmin, usersAdminList, sesiOnlineAdmin, putusKoneksiSesi } = useApp()
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [_ticks, setTicks] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTicks(t => t + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatSisaWaktu = (sesi) => {
    if (!sesi.expiredAt) return sesi.sisa || 'Aktif'
    const sisaDetik = Math.max(0, Math.floor((sesi.expiredAt - Date.now()) / 1000))
    if (sisaDetik <= 0) return 'Habis'

    const jam = Math.floor(sisaDetik / 3600)
    const menit = Math.floor((sisaDetik % 3600) / 60)
    const detik = sisaDetik % 60

    if (jam > 0) {
      return `${jam}j ${menit}m ${detik}s`
    } else if (menit > 0) {
      return `${menit}m ${detik}s`
    } else {
      return `${detik}s`
    }
  }

  const tiketTerbuka = laporanList.filter(l => l.status === 'OPEN').length
  const filteredReports = laporanList.filter(l => filterStatus === 'ALL' ? true : l.status === filterStatus)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-6xl mx-auto space-y-10">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-500 font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
              <ShieldAlert size={12} />
              System Root
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">SkyLink Admin Cockpit — Kelompok 5</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Database: Connected</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-6 rounded-3xl shadow-lg relative overflow-hidden group hover:border-sky-500/30 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Total Pengguna</span>
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
              <Users size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-mono font-black tracking-tight">{usersAdminList?.length || 1248}</span>
            <span className="text-xs text-emerald-500 font-semibold">Anggota Terdaftar</span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-6 rounded-3xl shadow-lg relative overflow-hidden group hover:border-indigo-500/30 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Voucer Aktif</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
              <Wifi size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-mono font-black tracking-tight">{sesiOnlineAdmin?.length || 0}</span>
            <span className="text-xs text-slate-400 dark:text-zinc-500">Node Online</span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-6 rounded-3xl shadow-lg relative overflow-hidden group hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Tiket Terbuka</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Ticket size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-mono font-black tracking-tight text-amber-500">{tiketTerbuka}</span>
            <span className="text-xs text-slate-400 dark:text-zinc-500">Menunggu respons</span>
          </div>
        </div>

      </div>

      <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="text-sky-500" size={20} />
            <h2 className="text-xl font-bold tracking-tight">Tabel Sesi Aktif (Live Radius Node)</h2>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400">
            Realtime Sync
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                <th className="pb-3 px-4">Session ID</th>
                <th className="pb-3 px-4">Pengguna</th>
                <th className="pb-3 px-4">IP & MAC Address</th>
                <th className="pb-3 px-4">Paket Akses</th>
                <th className="pb-3 px-4">Sisa Waktu</th>
                <th className="pb-3 px-4 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/[0.05] text-sm">
              {sesiOnlineAdmin?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400 dark:text-zinc-600 font-mono text-xs">
                    Tidak ada node sesi terhubung saat ini.
                  </td>
                </tr>
              ) : (
                sesiOnlineAdmin?.map(sesi => (
                  <tr key={sesi.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-mono text-xs text-slate-400 dark:text-zinc-500">{sesi.id}</td>
                    <td className="py-4 px-4 font-semibold">{sesi.user}</td>
                    <td className="py-4 px-4 font-mono text-xs">
                      <div>{sesi.ip}</div>
                      <div className="text-slate-400 dark:text-zinc-500 text-[10px]">{sesi.mac}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-xs font-medium">
                        {sesi.paket}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-sky-600 dark:text-sky-400 font-bold">
                      <div className="flex items-center gap-1.5 mt-1">
                        <Clock size={12} />
                        {formatSisaWaktu(sesi)}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        onClick={() => putusKoneksiSesi(sesi.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-all"
                        title="Paksa putus sambungan pengguna ini dari jaringan"
                      >
                        <Unplug size={13} />
                        <span>Putus Koneksi</span>
                      </motion.button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Terminal className="text-amber-500" size={20} />
            <div>
              <h2 className="text-xl font-bold tracking-tight">Support Ticket Hub (Laporan Kendala)</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Pantau dan selesaikan kendala teknis pengguna SkyLink secara reaktif.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-black/30 p-1 rounded-xl border border-slate-200 dark:border-white/[0.06] text-xs font-medium self-start sm:self-auto">
            {['ALL', 'OPEN', 'RESOLVED'].map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === st ? 'bg-white dark:bg-[#1a1a22] shadow-sm font-bold text-sky-500' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {st === 'ALL' ? 'Semua' : st === 'OPEN' ? 'Terbuka' : 'Selesai'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <AnimatePresence>
            {filteredReports.length === 0 ? (
              <div className="col-span-2 py-12 text-center text-slate-400 dark:text-zinc-600 font-mono text-sm border border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
                Tidak ada tiket laporan dalam kategori ini.
              </div>
            ) : (
              filteredReports.map(rep => {
                const isResolved = rep.status === 'RESOLVED'
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: isResolved ? 0.65 : 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={SPRING}
                    key={rep.id}
                    className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                      isResolved
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-500/20 text-slate-600 dark:text-zinc-400'
                        : 'bg-slate-50 dark:bg-[#16161e] border-slate-200 dark:border-white/[0.08] shadow-md hover:border-sky-500/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-zinc-300">
                            {rep.id}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                            • {rep.username}
                          </span>
                        </div>
                        <span className={`text-[10px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                          isResolved
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 animate-pulse'
                        }`}>
                          {rep.status}
                        </span>
                      </div>

                      <h3 className={`font-bold text-base mb-2 ${isResolved ? 'line-through text-slate-400 dark:text-zinc-500' : ''}`}>
                        {rep.category}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed bg-white/60 dark:bg-black/20 p-3 rounded-xl border border-slate-200/50 dark:border-white/5 mb-4">
                        "{rep.description}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 dark:border-white/5 text-xs">
                      <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                        {new Date(rep.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                      </span>

                      {!isResolved ? (
                        <motion.button
                          whileTap={{ scale: 0.94 }}
                          transition={SPRING}
                          onClick={() => selesaikanLaporanAdmin(rep.id)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all"
                        >
                          <CheckCircle2 size={14} />
                          <span>Tandai Selesai</span>
                        </motion.button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold font-mono text-[11px]">
                          <CheckCircle2 size={14} />
                          Diselesaikan
                        </span>
                      )}
                    </div>
                  </motion.div>
                )
              })
            )}
          </AnimatePresence>
        </div>
      </div>

    </motion.div>
  )
}

import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Wifi, Gauge, Receipt, User, LogOut, ShieldAlert, Users, Key } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CommandPalette() {
  const [terbuka, setTerbuka] = useState(false);
  const [kataKunci, setKataKunci] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useApp();

  useEffect(() => {
    const tanganiTombol = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerbuka((prev) => !prev);
      }
      if (e.key === 'Escape') setTerbuka(false);
    };
    document.addEventListener('keydown', tanganiTombol);
    return () => document.removeEventListener('keydown', tanganiTombol);
  }, []);

  useEffect(() => {
    if (terbuka) {
      setKataKunci('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [terbuka]);

  const isAdmin = user?.role === 'ADMIN';

  const menuTersedia = isAdmin ? [
    { id: 'cockpit', label: 'Cockpit Monitoring', ikon: ShieldAlert, aksi: () => navigate('/admin') },
    { id: 'users', label: 'Manajemen Pengguna & Sesi', ikon: Users, aksi: () => navigate('/admin/users') },
    { id: 'profile', label: 'Keamanan Admin', ikon: Key, aksi: () => navigate('/admin/profile') },
    { id: 'logout', label: 'Keluar dari Root', ikon: LogOut, aksi: logout }
  ] : [
    { id: 'paket', label: 'Beli Paket Internet', ikon: Wifi, aksi: () => navigate('/paket') },
    { id: 'speedtest', label: 'Uji Kecepatan Aktual', ikon: Gauge, aksi: () => navigate('/speedtest') },
    { id: 'riwayat', label: 'Lihat Riwayat & Cetak Struk', ikon: Receipt, aksi: () => navigate('/riwayat') },
    { id: 'profil', label: 'Pengaturan Akun Saya', ikon: User, aksi: () => navigate('/profil') },
    { id: 'logout', label: 'Keluar dari Sistem', ikon: LogOut, aksi: logout }
  ];

  const menuDisaring = menuTersedia.filter(menu => 
    menu.label.toLowerCase().includes(kataKunci.toLowerCase())
  );

  const jalankanAksi = (aksi) => {
    aksi();
    setTerbuka(false);
  };

  return (
    <AnimatePresence>
      {terbuka && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[100] bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm"
            onClick={() => setTerbuka(false)}
          />
          <div className="fixed inset-0 z-[101] flex items-start justify-center pt-[15vh] sm:pt-[20vh] px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: -10 }} transition={{ duration: 0.15 }}
              className="w-full max-w-xl bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              <div className="flex items-center px-4 border-b border-slate-100 dark:border-white/[0.05]">
                <Search size={18} className="text-slate-400" />
                <input
                  ref={inputRef} type="text" value={kataKunci} onChange={(e) => setKataKunci(e.target.value)} placeholder="Ketik perintah atau pencarian..."
                  className="w-full px-4 py-4 bg-transparent text-sm text-slate-900 dark:text-zinc-100 focus:outline-none placeholder-slate-400"
                />
                <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-md">ESC</kbd>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {menuDisaring.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">Perintah tidak ditemukan.</div>
                ) : (
                  menuDisaring.map((menu) => (
                    <button
                      key={menu.id} onClick={() => jalankanAksi(menu.aksi)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/[0.04] hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                    >
                      <menu.ikon size={16} /> {menu.label}
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

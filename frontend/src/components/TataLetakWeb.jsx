import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Wifi, Receipt, Gauge, User, LogOut, Sun, Moon, ShieldAlert, Users, Key, UserCog } from 'lucide-react'
import { useApp } from '../context/AppContext'
import CommandPalette from './CommandPalette'

const SPRING = { type: "spring", stiffness: 400, damping: 30 }

const menuPengguna = [
  { to: '/',          ikon: Home,    label: 'Beranda' },
  { to: '/paket',     ikon: Wifi,    label: 'Beli Paket' },
  { to: '/riwayat',   ikon: Receipt, label: 'Riwayat Pembelian' },
  { to: '/speedtest', ikon: Gauge,   label: 'Uji Kecepatan' },
  { to: '/profil',    ikon: User,    label: 'Akun Saya' }
]

const menuAdmin = [
  { to: '/admin',          ikon: ShieldAlert, label: 'Cockpit Monitoring' },
  { to: '/admin/users',    ikon: Users,       label: 'Manajemen Pengguna' },
  { to: '/admin/staff',    ikon: UserCog,     label: 'Manajemen Staff' },
  { to: '/admin/packages', ikon: Wifi,        label: 'Manajemen Paket' },
  { to: '/admin/profile',  ikon: Key,         label: 'Keamanan Admin' }
]

export default function TataLetakWeb({ children }) {
  const { user, tema, gantiTema, logout } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'MODERATOR'
  const filteredMenuAdmin = menuAdmin.filter(menu => {
    if (menu.to === '/admin/staff' && user?.role !== 'ADMIN') {
      return false
    }
    return true
  })
  const menuUtama = isAdmin ? filteredMenuAdmin : menuPengguna

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 flex relative overflow-hidden font-sans transition-colors duration-300">
      <CommandPalette />

      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-[#09090b] border-r border-slate-200 dark:border-white/[0.08] p-6 flex-col justify-between z-40 select-none transition-colors duration-300">
        <div>
          <div className="flex items-center justify-between px-2 py-4 select-none">
            <div className="flex items-center gap-3">
              <img src="/Skylink_logo_nb.png" alt="SkyLink" className="w-7 h-7 object-contain" />
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight leading-none">SkyLink</span>
                {isAdmin && <span className="text-[10px] font-mono text-rose-500 font-extrabold tracking-widest mt-1">ROOT CONSOLE</span>}
              </div>
            </div>
            <kbd className="hidden lg:inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-md">⌘ K</kbd>
          </div>

          <div className="h-px bg-slate-200 dark:bg-white/[0.06] my-4" />

          <nav className="flex flex-col gap-1">
            {menuUtama.map(menu => {
              const Icon = menu.ikon
              const isAdminRoute = menu.to.startsWith('/admin')
              return (
                <NavLink
                  key={menu.to}
                  to={menu.to}
                  end={menu.to === '/' || menu.to === '/admin'}
                  className={({ isActive }) =>
                    `flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-medium transition-all duration-200 border border-transparent ${
                      isActive
                        ? isAdminRoute
                          ? 'bg-rose-500/10 text-rose-500 font-bold !border-rose-500/20 shadow-sm'
                          : 'bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold shadow-sm'
                        : isAdminRoute
                          ? 'text-slate-500 hover:text-rose-400 hover:bg-rose-500/5'
                          : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{menu.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="border-t border-slate-200 dark:border-white/[0.06] pt-5">
          <div className="flex items-center gap-3 mb-4 px-2">
            {user?.foto ? (
              <img
                src={user.foto}
                alt={user.username}
                className={`w-9 h-9 rounded-full object-cover shrink-0 shadow-md border ${
                  isAdmin ? 'border-rose-500/30' : 'border-sky-500/30'
                }`}
              />
            ) : (
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 shadow-md ${
                isAdmin ? 'bg-gradient-to-br from-rose-500 to-amber-500 shadow-rose-500/20' : 'bg-gradient-to-br from-sky-500 to-indigo-500 shadow-sky-500/20'
              }`}>
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{user?.username || 'Pengguna'}</p>
              <p className="text-[10px] text-slate-400 dark:text-zinc-600 truncate">
                {user?.role === 'ADMIN' ? 'System Administrator' : user?.role === 'MODERATOR' ? 'System Moderator' : 'Member Aktif'}
              </p>
            </div>
            <button
              onClick={gantiTema}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              title={tema === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            >
              {tema === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-slate-500" />}
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 dark:text-zinc-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/5 transition-all"
          >
            <LogOut size={14} />
            Keluar dari Sesi
          </button>
        </div>
      </aside>

      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-[#121215]/90 backdrop-blur-2xl border border-slate-200 dark:border-white/10 px-5 py-3.5 rounded-full z-50 flex items-center gap-5 shadow-2xl overflow-x-auto max-w-[90vw]">
        {menuUtama.map(menu => {
          const Icon = menu.ikon
          const isAdminRoute = menu.to.startsWith('/admin')
          return (
            <NavLink
              key={menu.to}
              to={menu.to}
              end={menu.to === '/' || menu.to === '/admin'}
              className={({ isActive }) =>
                `relative p-2 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                  isActive ? (isAdminRoute ? 'text-rose-500' : 'text-sky-500') : 'text-slate-400 dark:text-zinc-600'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="navPillMobile"
                      transition={SPRING}
                      className={`absolute inset-0 rounded-xl z-0 ${isAdminRoute ? 'bg-rose-500/10' : 'bg-sky-500/10'}`}
                    />
                  )}
                  <Icon size={20} className="relative z-10" />
                </>
              )}
            </NavLink>
          )
        })}
        <button
          onClick={gantiTema}
          className="relative p-2 rounded-xl flex items-center justify-center text-slate-400 dark:text-zinc-600 hover:text-amber-500 dark:hover:text-amber-400 transition-colors shrink-0"
        >
          {tema === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      <main className="flex-1 min-h-screen lg:ml-64 p-6 sm:p-12 bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 transition-colors duration-300 pb-32 lg:pb-10">
        {children}
      </main>
    </div>
  )
}

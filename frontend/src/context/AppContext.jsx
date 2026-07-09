import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const safeParseJSON = (key, storage = localStorage) => {
  try {
    const raw = storage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

export function AppProvider({ children }) {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'dark'
  })

  useEffect(() => {
    if (tema === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('tema', tema)
  }, [tema])

  const gantiTema = () => {
    setTema(prev => prev === 'dark' ? 'light' : 'dark')
  }

  const [currentUser, setCurrentUser] = useState(() => {
    const local = safeParseJSON('currentUser', localStorage)
    const session = safeParseJSON('currentUser', sessionStorage)
    return local || session || null
  })

  const [activeVoucher, setActiveVoucher] = useState(() => {
    return safeParseJSON('activeVoucher', localStorage) || safeParseJSON('activeVoucher', sessionStorage) || null
  })

  const [transaksiDraft, setTransaksiDraft] = useState(null)
  const [otpSementara, setOtpSementara] = useState(null)

  const [paketList, setPaketList] = useState(() => {
    const stored = safeParseJSON('daftarPaket', localStorage)
    if (stored && stored.length > 0) return stored
    const defaultPaket = [
      { id: 1, nama: '1 Jam', harga: 2000, tipe: 'jam', durasiJam: 1 },
      { id: 2, nama: '2 Jam', harga: 3500, tipe: 'jam', durasiJam: 2 },
      { id: 3, nama: '3 Jam', harga: 5000, tipe: 'jam', durasiJam: 3 },
      { id: 4, nama: '24 Jam', harga: 10000, tipe: 'hari', durasiJam: 24 },
      { id: 5, nama: '3 Hari', harga: 25000, tipe: 'hari', durasiJam: 72 },
      { id: 6, nama: '7 Hari', harga: 50000, tipe: 'hari', durasiJam: 168 }
    ]
    localStorage.setItem('daftarPaket', JSON.stringify(defaultPaket))
    return defaultPaket
  })

  const [systemUsers, setSystemUsers] = useState(() => {
    const stored = safeParseJSON('systemUsers', localStorage)
    if (stored && stored.length > 0) return stored
    const defaultSystemUsers = [
      { id: 'SYS-101', username: 'superuser', email: 'admin@skylink.com', password: 'admin123', role: 'ADMIN', foto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80' },
      { id: 'SYS-102', username: 'moderator1', email: 'mod@skylink.com', password: 'mod123', role: 'MODERATOR', foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80' }
    ]
    localStorage.setItem('systemUsers', JSON.stringify(defaultSystemUsers))
    return defaultSystemUsers
  })

  const [usersAdminList, setUsersAdminList] = useState(() => {
    const stored = safeParseJSON('users', localStorage) || []
    if (stored.length > 0) return stored
    const defaultUsers = [
      { id: 'USR-101', username: 'Kelompok 5', email: 'kelompok5@skylink.com', password: 'password123', status: 'ACTIVE', voucher: 'Kilat (1 Jam)', joined: '2026-06-25' },
      { id: 'USR-102', username: 'Budi Santoso', email: 'budi.s@gmail.com', password: 'password123', status: 'ACTIVE', voucher: 'Marathon (24 Jam)', joined: '2026-06-26' },
      { id: 'USR-103', username: 'Siti Rahma', email: 'siti.rahma@yahoo.com', password: 'password123', status: 'SUSPENDED', voucher: 'Reguler (3 Jam)', joined: '2026-06-27' },
      { id: 'USR-104', username: 'Doni Pratama', email: 'doni.pratama@skylink.com', password: 'password123', status: 'ACTIVE', voucher: '-', joined: '2026-06-28' }
    ]
    localStorage.setItem('users', JSON.stringify(defaultUsers))
    return defaultUsers
  })

  const [sesiOnlineAdmin, setSesiOnlineAdmin] = useState(() => {
    const stored = safeParseJSON('sesiOnlineAdmin', localStorage)
    if (stored) return stored
    const now = Date.now()
    const defaultSesi = [
      { id: 'SES-01', user: 'Kelompok 5', ip: '192.168.10.14', mac: '00:1A:2B:3C:4D:5E', paket: 'Kilat (1 Jam)', expiredAt: now + 42 * 60 * 1000 + 10 * 1000, status: 'ONLINE' },
      { id: 'SES-02', user: 'Budi Santoso', ip: '192.168.10.22', mac: '44:33:22:11:00:AA', paket: 'Marathon (24 Jam)', expiredAt: now + 18 * 3600 * 1000 + 15 * 60 * 1000, status: 'ONLINE' },
      { id: 'SES-03', user: 'Doni Pratama', ip: '192.168.10.88', mac: '12:34:56:78:9A:BC', paket: 'Kilat (1 Jam)', expiredAt: now + 12 * 60 * 1000 + 40 * 1000, status: 'ONLINE' }
    ]
    localStorage.setItem('sesiOnlineAdmin', JSON.stringify(defaultSesi))
    return defaultSesi
  })

  const toggleNonaktifkanUser = (userId) => {
    const updated = usersAdminList.map(u => {
      if (u.id === userId) {
        return { ...u, status: u.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED' }
      }
      return u
    })
    setUsersAdminList(updated)
    localStorage.setItem('users', JSON.stringify(updated))
  }

  const putusKoneksiSesi = (sesiId) => {
    const target = sesiOnlineAdmin.find(s => s.id === sesiId)
    if (target && target.user) {
      localStorage.setItem('force_disconnect_' + target.user.toLowerCase(), Date.now().toString())
    }
    const updated = sesiOnlineAdmin.filter(s => s.id !== sesiId)
    setSesiOnlineAdmin(updated)
    localStorage.setItem('sesiOnlineAdmin', JSON.stringify(updated))
  }

  const register = (username, email, password) => {
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')

    const isExist = existingUsers.find(
      u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase()
    )

    if (isExist) throw new Error("Username atau email sudah dipakai!")

    const newUser = {
      id: 'USR-' + Math.floor(100 + Math.random() * 900),
      username,
      email,
      password,
      status: 'ACTIVE',
      voucher: '-',
      joined: new Date().toISOString().split('T')[0],
      history: []
    }
    const updated = [...existingUsers, newUser]
    localStorage.setItem('users', JSON.stringify(updated))
    setUsersAdminList(updated)

    const sesiBaru = {
      id: 'SES-' + Math.floor(10 + Math.random() * 90),
      user: username,
      ip: `192.168.10.${Math.floor(100 + Math.random() * 150)}`,
      mac: `${Math.floor(Math.random() * 89 + 10)}:AA:BB:CC:DD:EE`,
      paket: 'Trial Akses',
      expiredAt: Date.now() + 3600 * 1000, // 1 hour
      status: 'ONLINE'
    }
    const updatedSesi = [sesiBaru, ...sesiOnlineAdmin]
    setSesiOnlineAdmin(updatedSesi)
    localStorage.setItem('sesiOnlineAdmin', JSON.stringify(updatedSesi))

    return true
  }

  const [laporanList, setLaporanList] = useState(() => {
    const local = safeParseJSON('laporanList', localStorage)
    if (local && local.length > 0) return local
    return [
      { id: 'REP-101', userId: 'user-1', username: 'Kelompok 5', category: 'Masalah Koneksi', description: 'Koneksi lambat saat malam hari di area lobi.', status: 'OPEN', createdAt: new Date(Date.now() - 3600000).toISOString() },
      { id: 'REP-102', userId: 'user-2', username: 'Budi Santoso', category: 'Gagal Aktivasi Voucer', description: 'Voucher kode SKY-99881 tidak bisa diaktifkan.', status: 'OPEN', createdAt: new Date(Date.now() - 7200000).toISOString() }
    ]
  })

  const buatLaporanUser = async (category, description) => {
    const baru = {
      id: 'REP-' + Math.floor(100 + Math.random() * 900),
      userId: currentUser?.id || 'anon',
      username: currentUser?.username || 'Pengguna',
      category,
      description,
      status: 'OPEN',
      createdAt: new Date().toISOString()
    }
    const updated = [baru, ...laporanList]
    setLaporanList(updated)
    localStorage.setItem('laporanList', JSON.stringify(updated))
    
    try {
      await fetch('http://localhost:8080/api/v1/user/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, description })
      })
    } catch { /* fallback local */ }
    return true
  }

  const selesaikanLaporanAdmin = async (reportId) => {
    const updated = laporanList.map(r => r.id === reportId ? { ...r, status: 'RESOLVED' } : r)
    setLaporanList(updated)
    localStorage.setItem('laporanList', JSON.stringify(updated))

    try {
      await fetch(`http://localhost:8080/api/v1/admin/reports/${reportId}/resolve`, { method: 'PATCH' })
    } catch { /* fallback local */ }
    return true
  }

  const login = (identifier, password, ingatSesi = false) => {
    const matchedSysUser = systemUsers.find(
      u => (u.username.toLowerCase() === identifier.toLowerCase() ||
            u.email.toLowerCase() === identifier.toLowerCase()) &&
           u.password === password
    )

    if (matchedSysUser) {
      const adminUser = { id: matchedSysUser.id, username: matchedSysUser.username, email: matchedSysUser.email, role: matchedSysUser.role, foto: matchedSysUser.foto }
      if (ingatSesi) localStorage.setItem('currentUser', JSON.stringify(adminUser))
      else sessionStorage.setItem('currentUser', JSON.stringify(adminUser))
      setCurrentUser(adminUser)
      return adminUser
    }

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')

    const userTervalidasi = existingUsers.find(
      u => (u.username.toLowerCase() === identifier.toLowerCase() ||
            u.email.toLowerCase() === identifier.toLowerCase()) &&
           u.password === password
    )

    if (!userTervalidasi) throw new Error("Informasi login salah. Coba lagi.")
    if (userTervalidasi.status === 'SUSPENDED') throw new Error("Akun Anda telah dinonaktifkan oleh Administrator. Hubungi Support.")

    if (ingatSesi) {
      localStorage.setItem('currentUser', JSON.stringify(userTervalidasi))
    } else {
      sessionStorage.setItem('currentUser', JSON.stringify(userTervalidasi))
    }

    setCurrentUser(userTervalidasi)

    if (userTervalidasi.activeVoucher) {
      const v = userTervalidasi.activeVoucher
      const sisaSaatIni = Math.max(0, Math.floor((v.aktifSampai - Date.now()) / 1000))
      if (sisaSaatIni > 0) {
        setActiveVoucher(v)
        const storage = ingatSesi ? localStorage : sessionStorage
        storage.setItem('activeVoucher', JSON.stringify(v))
      }
    }

    const sudahOnline = sesiOnlineAdmin.some(s => s.user.toLowerCase() === userTervalidasi.username.toLowerCase())
    if (!sudahOnline) {
      const v = userTervalidasi.activeVoucher
      const sesiLogin = {
        id: 'SES-' + Math.floor(10 + Math.random() * 90),
        user: userTervalidasi.username,
        ip: `192.168.10.${Math.floor(100 + Math.random() * 150)}`,
        mac: `${Math.floor(Math.random() * 89 + 10)}:AA:BB:CC:DD:EE`,
        paket: v ? `${v.durasiJam} Jam` : 'Akses Standar',
        expiredAt: v ? v.aktifSampai : (Date.now() + 2 * 3600 * 1000), // Default 2 hours for standard access
        status: 'ONLINE'
      }
      const updatedSesi = [sesiLogin, ...sesiOnlineAdmin]
      setSesiOnlineAdmin(updatedSesi)
      localStorage.setItem('sesiOnlineAdmin', JSON.stringify(updatedSesi))
    }

    return userTervalidasi
  }

  const mintaKodeReset = (email) => {
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const target = existingUsers.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (!target) throw new Error('Alamat email tidak terdaftar.')
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    setOtpSementara(otp)
    return otp
  }

  const validasiOtpReset = (input) => {
    if (input !== otpSementara) throw new Error('Kode verifikasi tidak valid.')
    return true
  }

  const simpanPasswordBaru = (email, passBaru) => {
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const index = existingUsers.findIndex(u => u.email.toLowerCase() === email.toLowerCase())
    
    if (index !== -1) {
      existingUsers[index].password = passBaru
      localStorage.setItem('users', JSON.stringify(existingUsers))
      setOtpSementara(null)
      return true
    }
    return false
  }

  const perbaruiProfil = (newUsername, newPassword, newFoto) => {
    if (!currentUser) throw new Error("Tidak ada pengguna aktif.")

    const cleanUsername = newUsername.trim()
    if (!cleanUsername) throw new Error("Username tidak boleh kosong!")

    // Validasi apakah username sudah terpakai oleh user lain
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const usernameTaken = allUsers.some(
      u => u.id !== currentUser.id && u.username.toLowerCase() === cleanUsername.toLowerCase()
    )
    if (usernameTaken) {
      throw new Error("Username sudah digunakan oleh pengguna lain!")
    }

    const updatedUser = { ...currentUser, username: cleanUsername, foto: newFoto }
    if (newPassword && newPassword.trim()) {
      updatedUser.password = newPassword.trim()
    }

    // Update currentUser state
    setCurrentUser(updatedUser)

    // Simpan currentUser ke localStorage/sessionStorage
    const local = localStorage.getItem('currentUser')
    const session = sessionStorage.getItem('currentUser')
    if (local) {
      localStorage.setItem('currentUser', JSON.stringify(updatedUser))
    }
    if (session || !local) {
      sessionStorage.setItem('currentUser', JSON.stringify(updatedUser))
    }

    // Update systemUsers jika role adalah ADMIN atau MODERATOR
    if (currentUser.role === 'ADMIN' || currentUser.role === 'MODERATOR') {
      const updatedSysUsers = systemUsers.map(u => {
        if (u.id === currentUser.id) {
          const updated = { ...u, username: cleanUsername, foto: newFoto }
          if (newPassword && newPassword.trim()) {
            updated.password = newPassword.trim()
          }
          return updated
        }
        return u
      })
      setSystemUsers(updatedSysUsers)
      localStorage.setItem('systemUsers', JSON.stringify(updatedSysUsers))
    }

    // Update list users di localStorage & state usersAdminList
    const userIndex = allUsers.findIndex(u => u.id === currentUser.id)
    if (userIndex !== -1) {
      allUsers[userIndex] = { ...allUsers[userIndex], ...updatedUser }
      localStorage.setItem('users', JSON.stringify(allUsers))
      setUsersAdminList(allUsers)
    }

    // Update sesiOnlineAdmin untuk user yang sedang aktif
    const updatedSesi = sesiOnlineAdmin.map(s => {
      if (s.user.toLowerCase() === currentUser.username.toLowerCase()) {
        return { ...s, user: cleanUsername }
      }
      return s
    })
    setSesiOnlineAdmin(updatedSesi)
    localStorage.setItem('sesiOnlineAdmin', JSON.stringify(updatedSesi))

    // Update username di laporanList jika ada
    const updatedLaporan = laporanList.map(rep => {
      if (rep.userId === currentUser.id) {
        return { ...rep, username: cleanUsername }
      }
      return rep
    })
    setLaporanList(updatedLaporan)
    localStorage.setItem('laporanList', JSON.stringify(updatedLaporan))

    return true
  }

  const tambahSystemUser = (username, email, password, role, foto) => {
    const isExist = systemUsers.some(
      u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase()
    )
    if (isExist) throw new Error("Username atau email sudah digunakan oleh system user lain!")

    const newSysUser = {
      id: 'SYS-' + Math.floor(100 + Math.random() * 900),
      username,
      email,
      password,
      role,
      foto: foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80'
    }

    const updated = [...systemUsers, newSysUser]
    setSystemUsers(updated)
    localStorage.setItem('systemUsers', JSON.stringify(updated))
    return true
  }

  const editSystemUser = (id, username, email, password, role, foto) => {
    const isExist = systemUsers.some(
      u => u.id !== id && (u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase())
    )
    if (isExist) throw new Error("Username atau email sudah digunakan oleh system user lain!")

    const updated = systemUsers.map(u => {
      if (u.id === id) {
        const updatedItem = {
          ...u,
          username,
          email,
          role,
          foto: foto || u.foto
        }
        if (password && password.trim()) {
          updatedItem.password = password.trim()
        }
        return updatedItem
      }
      return u
    })

    setSystemUsers(updated)
    localStorage.setItem('systemUsers', JSON.stringify(updated))

    // Jika yang diedit adalah currentUser yang sedang login, update currentUser juga!
    if (currentUser && currentUser.id === id) {
      const updatedCurrentUser = {
        ...currentUser,
        username,
        email,
        role,
        foto: foto || currentUser.foto
      }
      setCurrentUser(updatedCurrentUser)
      const local = localStorage.getItem('currentUser')
      const session = sessionStorage.getItem('currentUser')
      if (local) {
        localStorage.setItem('currentUser', JSON.stringify(updatedCurrentUser))
      }
      if (session || !local) {
        sessionStorage.setItem('currentUser', JSON.stringify(updatedCurrentUser))
      }
    }

    return true
  }

  const hapusSystemUser = (id) => {
    if (currentUser && currentUser.id === id) {
      throw new Error("Anda tidak dapat menghapus akun Anda sendiri yang sedang aktif!")
    }
    const updated = systemUsers.filter(u => u.id !== id)
    setSystemUsers(updated)
    localStorage.setItem('systemUsers', JSON.stringify(updated))
    return true
  }

  const tambahPaket = (nama, harga, tipe, durasiJam) => {
    const newPaket = {
      id: Math.max(...paketList.map(p => p.id), 0) + 1,
      nama,
      harga: Number(harga),
      tipe,
      durasiJam: Number(durasiJam)
    }
    const updated = [...paketList, newPaket]
    setPaketList(updated)
    localStorage.setItem('daftarPaket', JSON.stringify(updated))
    return true
  }

  const editPaket = (id, nama, harga, tipe, durasiJam) => {
    const updated = paketList.map(p => {
      if (p.id === id) {
        return {
          ...p,
          nama,
          harga: Number(harga),
          tipe,
          durasiJam: Number(durasiJam)
        }
      }
      return p
    })
    setPaketList(updated)
    localStorage.setItem('daftarPaket', JSON.stringify(updated))
    return true
  }

  const hapusPaket = (id) => {
    const updated = paketList.filter(p => p.id !== id)
    setPaketList(updated)
    localStorage.setItem('daftarPaket', JSON.stringify(updated))
    return true
  }

  const logout = () => {
    setCurrentUser(null)
    setActiveVoucher(null)
    setTransaksiDraft(null)
    localStorage.removeItem('currentUser')
    sessionStorage.removeItem('currentUser')
    localStorage.removeItem('activeVoucher')
    sessionStorage.removeItem('activeVoucher')
  }

  const pilihPaket = (paketObj) => {
    setTransaksiDraft(paketObj)
  }

  const resetVoucher = () => {
    setActiveVoucher(null)
    localStorage.removeItem('activeVoucher')
    sessionStorage.removeItem('activeVoucher')
    if (currentUser) {
      const updated = { ...currentUser, activeVoucher: null }
      setCurrentUser(updated)
      localStorage.setItem('currentUser', JSON.stringify(updated))
    }
  }

  useEffect(() => {
    if (!currentUser || currentUser.role === 'ADMIN') return
    const checkStatus = () => {
      const allUsers = safeParseJSON('users', localStorage) || []
      const me = allUsers.find(u => u.username?.toLowerCase() === currentUser.username?.toLowerCase())
      if (me?.status === 'SUSPENDED') {
        alert("PEMBERITAHUAN KEAMANAN:\nAkun Anda telah dinonaktifkan oleh Administrator. Sesi Anda diakhiri.")
        logout()
        window.location.href = '/login'
        return
      }

      const discKey = 'force_disconnect_' + currentUser.username?.toLowerCase()
      if (localStorage.getItem(discKey)) {
        localStorage.removeItem(discKey)
        resetVoucher()
        alert("PEMBERITAHUAN SISTEM:\nKoneksi internet Anda telah diputuskan secara manual oleh Administrator.")
      }
    }
    checkStatus()
    const interval = setInterval(checkStatus, 1500)
    window.addEventListener('storage', checkStatus)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', checkStatus)
    }
  }, [currentUser])

  const aktivasiVoucherSukses = (metodeBayar) => {
    if (!currentUser || !transaksiDraft) return

    const now = Date.now()
    const durasiMs = (Number(transaksiDraft?.durasiJam) || 1) * 3600 * 1000
    const expiredAt = now + durasiMs

    const token = "SKY-" + Math.random().toString(36).substring(2, 7).toUpperCase()

    const v = {
      token,
      durasiJam: transaksiDraft.durasiJam,
      aktifSampai: expiredAt,
      sisaDetik: (Number(transaksiDraft?.durasiJam) || 1) * 3600
    }

    const riwayatBaru = {
      id: "TRX-" + Math.floor(100000 + Math.random() * 900000),
      paket: transaksiDraft.nama,
      nominal: transaksiDraft.harga,
      tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      metode: metodeBayar,
      status: "BERHASIL"
    }

    const updatedUser = { ...currentUser }
    if (!Array.isArray(updatedUser.history)) updatedUser.history = []
    updatedUser.history.push(riwayatBaru)
    updatedUser.activeVoucher = v

    setActiveVoucher(v)
    localStorage.setItem('activeVoucher', JSON.stringify(v))

    setCurrentUser(updatedUser)
    localStorage.setItem('currentUser', JSON.stringify(updatedUser))

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const idx = allUsers.findIndex(u => u.id === updatedUser.id)
    if (idx !== -1) {
      allUsers[idx] = updatedUser
      localStorage.setItem('users', JSON.stringify(allUsers))
    }

    let updatedSesi = sesiOnlineAdmin.map(s => {
      if (s.user.toLowerCase() === currentUser.username.toLowerCase()) {
        return { ...s, paket: transaksiDraft.nama, expiredAt: expiredAt, status: 'ONLINE' }
      }
      return s
    })
    if (!updatedSesi.some(s => s.user.toLowerCase() === currentUser.username.toLowerCase())) {
      updatedSesi = [{
        id: 'SES-' + Math.floor(10 + Math.random() * 90),
        user: currentUser.username,
        ip: `192.168.10.${Math.floor(100 + Math.random() * 150)}`,
        mac: `${Math.floor(Math.random() * 89 + 10)}:AA:BB:CC:DD:EE`,
        paket: transaksiDraft.nama,
        expiredAt: expiredAt,
        status: 'ONLINE'
      }, ...updatedSesi]
    }
    setSesiOnlineAdmin(updatedSesi)
    localStorage.setItem('sesiOnlineAdmin', JSON.stringify(updatedSesi))
  }

  return (
    <AppContext.Provider value={{
      tema,
      gantiTema,
      user: currentUser,
      activeVoucher,
      daftarPaket: paketList,
      transaksiDraft,
      laporanList,
      buatLaporanUser,
      selesaikanLaporanAdmin,
      usersAdminList,
      sesiOnlineAdmin,
      toggleNonaktifkanUser,
      putusKoneksiSesi,
      pilihPaket,
      aktivasiVoucherSukses,
      resetVoucher,
      otpSementara,
      mintaKodeReset,
      validasiOtpReset,
      simpanPasswordBaru,
      login,
      register,
      logout,
      perbaruiProfil,
      systemUsers,
      tambahSystemUser,
      editSystemUser,
      hapusSystemUser,
      tambahPaket,
      editPaket,
      hapusPaket
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp harus digunakan di dalam AppProvider')
  return context
}

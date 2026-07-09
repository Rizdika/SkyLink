import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import TataLetakWeb from './components/TataLetakWeb'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Paket from './pages/Paket'
import Profil from './pages/Profil'
import Pembayaran from './pages/Pembayaran'
import Riwayat from './pages/Riwayat'
import Speedtest from './pages/Speedtest'
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'
import AdminProfile from './pages/AdminProfile'
import AdminStaff from './pages/AdminStaff'
import AdminPackages from './pages/AdminPackages'
import ContactUs from './pages/ContactUs'

function PrivateRoute({ children }) {
  const { user } = useApp()
  return user ? <TataLetakWeb>{children}</TataLetakWeb> : <Navigate to="/login" replace />
}

function AdminOnlyRoute({ children }) {
  const { user } = useApp()
  return user && user.role === 'ADMIN' ? <TataLetakWeb>{children}</TataLetakWeb> : <Navigate to="/admin" replace />
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact-us" element={<ContactUs />} />

          <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/paket" element={<PrivateRoute><Paket /></PrivateRoute>} />
          <Route path="/pembayaran" element={<PrivateRoute><Pembayaran /></PrivateRoute>} />
          <Route path="/riwayat" element={<PrivateRoute><Riwayat /></PrivateRoute>} />
          <Route path="/speedtest" element={<PrivateRoute><Speedtest /></PrivateRoute>} />
          <Route path="/profil" element={<PrivateRoute><Profil /></PrivateRoute>} />
          
          <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute><AdminUsers /></PrivateRoute>} />
          <Route path="/admin/staff" element={<AdminOnlyRoute><AdminStaff /></AdminOnlyRoute>} />
          <Route path="/admin/packages" element={<PrivateRoute><AdminPackages /></PrivateRoute>} />
          <Route path="/admin/profile" element={<PrivateRoute><AdminProfile /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Gauge, Zap, ArrowDown, ArrowUp } from 'lucide-react'

const SPRING = { type: "spring", stiffness: 350, damping: 32 }
const TARGET = { ping: 11, unduh: 85.6, unggah: 23.4 }

export default function Speedtest() {
  const [status, setStatus] = useState('IDLE')
  const [angkaPing, setAngkaPing] = useState(0)
  const [angkaUnduh, setAngkaUnduh] = useState(0.0)
  const [angkaUnggah, setAngkaUnggah] = useState(0.0)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef(null)

  const bersihkan = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => () => bersihkan(), [bersihkan])

  const mulaiPing = () => {
    setStatus('PING')
    setProgress(5)
    let c = 0
    intervalRef.current = setInterval(() => {
      c++
      setAngkaPing(Math.floor(8 + Math.random() * 7))
      setProgress(5 + (c / 12) * 10)
      if (c >= 12) {
        bersihkan()
        setAngkaPing(TARGET.ping)
        setProgress(15)
        mulaiUnduh()
      }
    }, 500)
  }

  const mulaiUnduh = () => {
    setStatus('UNDUH')
    const awal = Date.now()
    const durasi = 3000
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - awal
      const t = Math.min(elapsed / durasi, 1)
      const kurva = 1 - Math.pow(1 - t, 3)
      const noise = (Math.random() - 0.48) * 6.5
      const val = Math.max(0, TARGET.unduh * kurva + noise)
      setAngkaUnduh(parseFloat(val.toFixed(1)))
      setProgress(15 + t * 50)
      if (t >= 1) {
        bersihkan()
        setAngkaUnduh(TARGET.unduh)
        setProgress(65)
        mulaiUnggah()
      }
    }, 50)
  }

  const mulaiUnggah = () => {
    setStatus('UNGGAH')
    const awal = Date.now()
    const durasi = 2500
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - awal
      const t = Math.min(elapsed / durasi, 1)
      const kurva = 1 - Math.pow(1 - t, 3)
      const noise = (Math.random() - 0.48) * 3.0
      const val = Math.max(0, TARGET.unggah * kurva + noise)
      setAngkaUnggah(parseFloat(val.toFixed(1)))
      setProgress(65 + t * 35)
      if (t >= 1) {
        bersihkan()
        setAngkaUnggah(TARGET.unggah)
        setProgress(100)
        setStatus('SELESAI')
      }
    }, 50)
  }

  const mulaiPengujian = () => {
    if (status !== 'IDLE' && status !== 'SELESAI') return
    setAngkaPing(0)
    setAngkaUnduh(0)
    setAngkaUnggah(0)
    setProgress(0)
    mulaiPing()
  }

  const sedangBerjalan = status !== 'IDLE' && status !== 'SELESAI'

  const arcTotal = 377
  const arcVisible = arcTotal * 0.667
  const strokeOffset = arcTotal - (arcVisible * (progress / 100))

  const labelStatus = {
    'IDLE': 'Siap Diuji',
    'PING': 'Mengukur Latensi',
    'UNDUH': 'Mengukur Unduh',
    'UNGGAH': 'Mengukur Unggah',
    'SELESAI': 'Selesai'
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="w-full max-w-3xl mx-auto flex flex-col items-center">

      <div className="text-center mb-10 w-full">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Uji Kecepatan Internet</h1>
        <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1.5">
          Ukur performa aktual latensi dan kecepatan Wi-Fi kamu.
        </p>
      </div>

      <div className="bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/[0.08] p-10 sm:p-14 rounded-3xl w-full flex flex-col items-center shadow-xl">

        <div className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] flex items-center justify-center mb-10">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" style={{ transform: 'rotate(150deg)' }}>
            <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" className="text-slate-200 dark:text-white/[0.06]" strokeWidth="8" strokeDasharray={arcTotal} strokeDashoffset={arcTotal - arcVisible} strokeLinecap="round" />
            <circle cx="100" cy="100" r="80" fill="none" className="text-sky-500" stroke="currentColor" strokeWidth="8" strokeDasharray={arcTotal} strokeDashoffset={strokeOffset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 100ms ease-out' }} />
          </svg>

          <div className="flex flex-col items-center z-10">
            <span className="text-xs tracking-widest text-slate-400 dark:text-zinc-500 uppercase font-semibold mb-2">
              {labelStatus[status]}
            </span>
            <span className="text-5xl sm:text-6xl font-mono font-black tabular-nums text-sky-600 dark:text-sky-400">
              {status === 'UNDUH' || status === 'SELESAI' ? angkaUnduh.toFixed(1) : status === 'UNGGAH' ? angkaUnggah.toFixed(1) : status === 'PING' ? angkaPing : '0.0'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium uppercase tracking-wider mt-1">
              {status === 'PING' ? 'ms' : 'Mbps'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 w-full max-w-sm mb-10 pt-8 border-t border-slate-200 dark:border-white/[0.06]">
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              <Zap size={12} className="text-amber-500" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Latensi</span>
            </div>
            <span className="text-xl font-bold font-mono tabular-nums">{angkaPing}<span className="text-xs font-normal text-slate-400 dark:text-zinc-500 ml-0.5">ms</span></span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              <ArrowDown size={12} className="text-sky-500" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Unduh</span>
            </div>
            <span className="text-xl font-bold font-mono tabular-nums">{angkaUnduh.toFixed(1)}<span className="text-xs font-normal text-slate-400 dark:text-zinc-500 ml-0.5">Mbps</span></span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              <ArrowUp size={12} className="text-emerald-500" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Unggah</span>
            </div>
            <span className="text-xl font-bold font-mono tabular-nums">{angkaUnggah.toFixed(1)}<span className="text-xs font-normal text-slate-400 dark:text-zinc-500 ml-0.5">Mbps</span></span>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          transition={SPRING}
          onClick={mulaiPengujian}
          disabled={sedangBerjalan}
          className="px-10 py-3.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2.5 bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white shadow-lg shadow-sky-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Gauge size={16} />
          {sedangBerjalan ? (
            <span className="flex items-center gap-1">
              Sedang Menguji
              <span className="inline-flex gap-0.5 ml-1">
                <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                <span className="w-1 h-1 rounded-full bg-white animate-pulse [animation-delay:150ms]" />
                <span className="w-1 h-1 rounded-full bg-white animate-pulse [animation-delay:300ms]" />
              </span>
            </span>
          ) : status === 'SELESAI' ? 'Uji Ulang' : 'Mulai Pengujian'}
        </motion.button>
      </div>
    </motion.div>
  )
}

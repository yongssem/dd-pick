import { useCallback, useEffect, useRef, useState } from 'react'
import SetupScreen from './components/SetupScreen.jsx'
import PickScreen from './components/PickScreen.jsx'
import Footer from './components/Footer.jsx'
import { playTick, playWin } from './lib/sfx.js'

const ROLL_MS = 1200

export default function App() {
  const [mode, setMode] = useState('setup')
  const [max, setMax] = useState(0)
  const [pool, setPool] = useState([])
  const [history, setHistory] = useState([])
  const [rolling, setRolling] = useState(false)
  const [current, setCurrent] = useState(null)
  const rollRef = useRef(null)

  const start = (n) => {
    const arr = Array.from({ length: n }, (_, i) => i + 1)
    setMax(n)
    setPool(arr)
    setHistory([])
    setCurrent(null)
    setRolling(false)
    setMode('picking')
  }

  const reset = () => {
    if (rollRef.current) clearInterval(rollRef.current)
    rollRef.current = null
    setMode('setup')
    setMax(0)
    setPool([])
    setHistory([])
    setCurrent(null)
    setRolling(false)
  }

  const pick = useCallback(() => {
    if (rolling || pool.length === 0) return
    const picked = pool[Math.floor(Math.random() * pool.length)]
    setRolling(true)
    rollRef.current = setInterval(() => {
      const flash = pool[Math.floor(Math.random() * pool.length)]
      setCurrent(flash)
      playTick()
    }, 70)
    setTimeout(() => {
      clearInterval(rollRef.current)
      rollRef.current = null
      setCurrent(picked)
      setPool((p) => p.filter((n) => n !== picked))
      setHistory((h) => [picked, ...h])
      setRolling(false)
      playWin()
    }, ROLL_MS)
  }, [pool, rolling])

  useEffect(() => {
    if (mode !== 'picking') return
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault()
        pick()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, pick])

  useEffect(() => () => {
    if (rollRef.current) clearInterval(rollRef.current)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-surface/80 backdrop-blur-md border-b-2 border-secondary shadow-[0_4px_0_0_#4f5e81] sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-canvas mx-auto">
          <button
            onClick={reset}
            className="flex items-center gap-2 transition-transform hover:-translate-y-0.5 active:translate-y-1"
            aria-label="홈으로"
          >
            <span className="material-symbols-outlined fill text-primary-container text-3xl">casino</span>
            <span className="font-display font-extrabold text-xl md:text-2xl text-primary">뚝딱 번호뽑기</span>
          </button>
          <div className="flex items-center gap-1">
            {mode === 'picking' && (
              <button onClick={reset} className="icon-btn" aria-label="설정">
                <span className="material-symbols-outlined">settings</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-10 w-full max-w-canvas mx-auto">
        {mode === 'setup' ? (
          <SetupScreen onStart={start} />
        ) : (
          <PickScreen
            max={max}
            pool={pool}
            history={history}
            rolling={rolling}
            current={current}
            onPick={pick}
            onReset={reset}
          />
        )}
      </main>
      <Footer showUpdates={mode === 'setup'} />
    </div>
  )
}

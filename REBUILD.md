# 뚝딱 번호뽑기 · 재현 가이드

이 문서 하나로 dd-pick 앱을 백지에서 재현할 수 있다.
Claude Code에게 던질 때 `이 REBUILD.md대로 처음부터 만들어줘` 한 줄이면 됨.

---

## 1. 앱 개요

- **이름**: 뚝딱 번호뽑기 (dd-pick)
- **용도**: 교실에서 1~N 중 중복 없이 한 명씩 번호를 뽑는 픽커
- **핵심 UX**:
  - 시작 화면에서 N 입력 (1~999, 기본 30)
  - 뽑기 화면에서 큰 버튼 또는 **스페이스바**로 뽑기
  - 1.2초간 숫자가 슬롯처럼 굴러가다가 정답으로 멈춤 (틱 사운드 + 정답 시 멜로디)
  - 뽑은 번호는 알약 칩으로 누적 (최신 = 오렌지)
  - 전체 리셋 / 풀이 비면 "모두 뽑았어요"
- **상태 없음**: localStorage 없음, 새로고침하면 초기화 (단발 도구)
- **백엔드 없음**: 순수 클라이언트

---

## 2. 기술 스택

- React 18 + Vite 5 + Tailwind 3
- 외부 라이브러리 **없음** (애니메이션/사운드 모두 네이티브)
  - 사운드: Web Audio API 직접
  - 트랜지션: CSS만 (framer-motion 사용 안 함)
- 폰트: Google Fonts CDN (Plus Jakarta Sans, Be Vietnam Pro, Material Symbols Outlined)
- 배포: Vercel + SPA fallback

---

## 3. 디자인 톤

**neo-brutalism lite**: 모던 Material 3 컬러 + 오프셋 솔리드 그림자 (수직 Y만, 사선 X).

### 컬러 토큰

| 토큰 | HEX | 용도 |
|---|---|---|
| `primary` | `#885200` | 로고/헤더 텍스트 (브라운) |
| `primary-container` | `#ff9f0a` | 메인 버튼 배경, 큰 숫자 (오렌지) |
| `secondary` | `#4f5e81` | 보조 텍스트, 보더 |
| `on-secondary-fixed` | `#0a1a3a` | 메인 그림자, 버튼 글자 (딥 네이비) |
| `on-secondary-container` | `#4e5d80` | 본문 보조 |
| `surface` | `#f8f9fa` | 헤더 배경 (반투명) |
| `surface-container-low` | `#f3f4f5` | 푸터 배경 |
| `outline-variant` | `#dac3ad` | 푸터 보더 |

### 폰트
- 헤드라인/숫자: **Plus Jakarta Sans** 700/800
- 본문/버튼: **Be Vietnam Pro** 400/500/700
- 아이콘: **Material Symbols Outlined** (FILL 토글)

### 모양
- `border-radius: 0.75rem` (rounded-xl), 원형 아이콘 버튼만 full
- 보더 2px solid (`#0a1a3a` primary, `#4f5e81` secondary)
- 그림자 (수직만):
  - primary: `0 8px 0 0 #0a1a3a`
  - secondary: `0 4px 0 0 #4f5e81`

### 인터랙션 (transition 0.15s ease)
- hover: `translateY(-2px)` + 그림자 2px 증가
- active: `translateY(8px)` 또는 4px + 그림자 제거 (푹 눌림)
- disabled: `.is-disabled` 클래스 (opacity-50 + pointer-events-none) — **native `disabled` 금지**

### 배경 (body)
파스텔 그라데이션 블롭 4~5개 + 도트 격자, `background-attachment: fixed`.

---

## 4. 폴더 구조

```
dd-pick/
├─ index.html           ← 빌드 산출물 (더블클릭 실행용, 단일 HTML)
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ vercel.json
├─ dev/
│  └─ index.html        ← Vite 개발 진입점
├─ public/
│  └─ favicon.svg
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ index.css
   ├─ lib/
   │  └─ sfx.js
   └─ components/
      ├─ SetupScreen.jsx
      ├─ PickScreen.jsx
      ├─ SlotBox.jsx
      ├─ HistoryGrid.jsx
      └─ Footer.jsx
```

---

## 5. 초기화 명령어

```bash
npm create vite@latest dd-pick -- --template react
cd dd-pick
npm install
npm install -D tailwindcss@^3 postcss autoprefixer vite-plugin-singlefile
npx tailwindcss init -p
mkdir dev
# Vite가 생성한 루트 index.html은 dev/index.html로 옮기고 (아래 6번 참고) 루트는 빌드 출력 자리로 비워둠
```

기본 생성된 `src/App.css`, `src/assets/` 등 더미 파일은 모두 삭제.

> **핵심**: 빌드 결과는 **루트 `index.html` 한 파일**로 떨어지며, JS/CSS 다 인라인됨. 이 파일을 더블클릭하면 어디서든 (USB, 바탕화면) 즉시 실행됨 — `npm run dev` / 로컬 서버 불필요. `dev/index.html`은 개발 모드 전용 진입점.

---

## 6. 파일별 전체 내용

### `package.json`
```json
{
  "name": "dd-pick",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "vite": "^5.4.11",
    "vite-plugin-singlefile": "^2.3.3"
  }
}
```

### `vite.config.js`
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  root: 'dev',
  publicDir: '../public',
  build: {
    outDir: '../',
    emptyOutDir: false,
  },
})
```

> `root: 'dev'` → 개발 진입점은 `dev/index.html`.
> `outDir: '../'` + `viteSingleFile()` → 빌드 시 JS/CSS 인라인된 단일 HTML이 프로젝트 루트 `index.html`로 출력 (더블클릭 가능).
> `base: './'` → 자원 경로를 상대경로로 만들어 `file://`에서도 작동.
> 빌드 시 "outDir is parent of root" 경고는 무시 (singlefile이 한 파일만 출력하므로 안전).

### `postcss.config.js`
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### `vercel.json`
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

### `tailwind.config.js`
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#885200',
        'primary-container': '#ff9f0a',
        'primary-fixed-dim': '#ffb868',
        secondary: '#4f5e81',
        'secondary-fixed': '#d9e2ff',
        'secondary-fixed-dim': '#b7c6ee',
        'on-secondary-fixed': '#0a1a3a',
        'on-secondary-container': '#4e5d80',
        surface: '#f8f9fa',
        'surface-container': '#edeeef',
        'surface-container-low': '#f3f4f5',
        'surface-container-high': '#e7e8e9',
        'surface-container-highest': '#e1e3e4',
        'on-surface': '#191c1d',
        'on-surface-variant': '#544433',
        'outline-variant': '#dac3ad',
        error: '#ba1a1a',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        offset: '0 8px 0 0 #0a1a3a',
        'offset-lg': '0 10px 0 0 #0a1a3a',
        'offset-sm': '0 4px 0 0 #4f5e81',
        'offset-sm-hover': '0 6px 0 0 #4f5e81',
      },
      maxWidth: {
        canvas: '800px',
      },
    },
  },
  plugins: [],
}
```

### `dev/index.html`
> 개발용 진입점. Vite가 이 파일을 읽어 `npm run dev`로 서빙. 루트 `index.html`은 빌드 산출물이므로 직접 작성하지 않음.
```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="교실용 번호 뽑기. 1부터 N까지 중복 없이 한 명씩 뽑습니다." />
    <meta property="og:title" content="뚝딱 번호뽑기 · dd-pick" />
    <meta property="og:description" content="교실용 번호 뽑기. 무궁무진클래스 · 용쌤" />
    <meta property="og:type" content="website" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Be+Vietnam+Pro:wght@400;500;700&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&display=swap" rel="stylesheet" />
    <title>뚝딱 번호뽑기 · dd-pick</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="../src/main.jsx"></script>
  </body>
</html>
```

> 주의: `src="../src/main.jsx"` (상대경로). Vite root가 `dev/`라서 `/src/...`로 쓰면 못 찾음.

### `public/favicon.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">
  <rect width="16" height="16" fill="#FFF8F0"/>
  <rect x="2" y="2" width="12" height="12" fill="#FF9500"/>
  <rect x="4" y="4" width="8" height="8" fill="#FFF8F0"/>
  <rect x="5" y="5" width="2" height="2" fill="#1A2A4A"/>
  <rect x="9" y="5" width="2" height="2" fill="#1A2A4A"/>
  <rect x="5" y="9" width="6" height="2" fill="#FF3B30"/>
</svg>
```

### `src/main.jsx`
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --shadow-navy: #0a1a3a;
  --shadow-secondary: #4f5e81;
}

html, body, #root {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  color: #191c1d;
  font-family: 'Be Vietnam Pro', system-ui, sans-serif;
}

body {
  background-color: #fceedb;
  background-image:
    radial-gradient(circle at 10% 12%, rgba(255, 159, 10, 0.45), transparent 42%),
    radial-gradient(circle at 92% 22%, rgba(255, 138, 178, 0.32), transparent 45%),
    radial-gradient(circle at 88% 82%, rgba(79, 94, 129, 0.32), transparent 48%),
    radial-gradient(circle at 18% 92%, rgba(146, 178, 255, 0.38), transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(255, 232, 188, 0.5), transparent 70%),
    radial-gradient(rgba(10, 26, 58, 0.14) 1.4px, transparent 1.4px);
  background-size: auto, auto, auto, auto, auto, 24px 24px;
  background-attachment: fixed;
}

.font-display {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}

.material-symbols-outlined {
  font-family: 'Material Symbols Outlined';
  font-weight: normal;
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  -webkit-font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
}
.material-symbols-outlined.fill {
  font-variation-settings: 'FILL' 1;
}

/* ===== 공통 버튼 (오프셋 솔리드 그림자) ===== */
.btn-primary {
  background: #ff9f0a;
  color: #0a1a3a;
  border: 2px solid #0a1a3a;
  border-radius: 0.75rem;
  box-shadow: 0 8px 0 0 #0a1a3a;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-weight: 700;
  padding: 1rem 1.5rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
  cursor: pointer;
  user-select: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 0 0 #0a1a3a;
}
.btn-primary:active {
  transform: translateY(8px);
  box-shadow: none;
}
.btn-primary.is-disabled {
  opacity: 0.5;
  pointer-events: none;
  transform: none;
  box-shadow: 0 8px 0 0 #0a1a3a;
}

.btn-secondary {
  background: #ffffff;
  color: #4f5e81;
  border: 2px solid #4f5e81;
  border-radius: 0.75rem;
  box-shadow: 0 4px 0 0 #4f5e81;
  font-family: 'Be Vietnam Pro', system-ui, sans-serif;
  font-weight: 700;
  padding: 0.5rem 1rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 0 #4f5e81;
}
.btn-secondary:active {
  transform: translateY(4px);
  box-shadow: none;
}

.icon-btn {
  color: #4f5e81;
  padding: 0.5rem;
  border-radius: 9999px;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.icon-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 0 #4f5e81;
  background: #e1e3e4;
}
.icon-btn:active {
  transform: translateY(4px);
  box-shadow: none;
}

/* ===== 카드 ===== */
.card {
  background: #ffffff;
  border: 2px solid #0a1a3a;
  border-radius: 0.75rem;
  box-shadow: 0 8px 0 0 #0a1a3a;
}

.chip {
  background: #ffffff;
  border: 2px solid #4f5e81;
  border-radius: 9999px;
  padding: 0.4rem 0.9rem;
  font-weight: 700;
  color: #4f5e81;
  font-size: 1rem;
}
.chip.latest {
  background: #ff9f0a;
  color: #0a1a3a;
  border-color: #0a1a3a;
  box-shadow: 0 3px 0 0 #0a1a3a;
}

/* ===== 슬롯 번호 (블러 글로우 효과) ===== */
.hero-number {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-weight: 800;
  color: #ff9f0a;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  user-select: none;
  line-height: 1;
  text-shadow: 0 0 10px rgba(255, 159, 10, 0.5), 0 0 20px rgba(255, 159, 10, 0.3);
}
.hero-number.rolling {
  filter: blur(2px);
  animation: hero-shake 0.08s ease-in-out infinite;
}
.hero-number.popped {
  animation: hero-pop 0.35s ease-out 1;
}
.hero-number.done {
  color: #4f5e81;
  text-shadow: none;
}

@keyframes hero-shake {
  0%   { transform: translate(0, 0); }
  25%  { transform: translate(-2px, 1px); }
  50%  { transform: translate(2px, -2px); }
  75%  { transform: translate(-1px, 2px); }
  100% { transform: translate(0, 0); }
}
@keyframes hero-pop {
  0%   { transform: scale(0.85); }
  60%  { transform: scale(1.12); }
  100% { transform: scale(1); }
}

.hero-glow {
  position: absolute;
  width: 16rem;
  height: 16rem;
  border-radius: 9999px;
  background: #ff9f0a;
  filter: blur(100px);
  opacity: 0.2;
  pointer-events: none;
}
```

### `src/lib/sfx.js`
```js
let ctx = null

const getCtx = () => {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

const beep = (freq, duration = 0.08, type = 'square', gain = 0.15) => {
  const ac = getCtx()
  if (!ac) return
  const t = ac.currentTime
  const osc = ac.createOscillator()
  const g = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(gain, t + 0.005)
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.connect(g).connect(ac.destination)
  osc.start(t)
  osc.stop(t + duration + 0.02)
}

export const playTick = () => beep(880, 0.04, 'square', 0.08)

export const playWin = () => {
  const ac = getCtx()
  if (!ac) return
  const notes = [
    [523, 0],
    [659, 0.1],
    [784, 0.2],
    [1047, 0.3],
    [784, 0.45],
    [1047, 0.55],
  ]
  const t0 = ac.currentTime
  notes.forEach(([freq, offset]) => {
    const osc = ac.createOscillator()
    const g = ac.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(freq, t0 + offset)
    g.gain.setValueAtTime(0, t0 + offset)
    g.gain.linearRampToValueAtTime(0.18, t0 + offset + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + offset + 0.25)
    osc.connect(g).connect(ac.destination)
    osc.start(t0 + offset)
    osc.stop(t0 + offset + 0.28)
  })
}
```

### `src/App.jsx`
```jsx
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
      <Footer />
    </div>
  )
}
```

### `src/components/SetupScreen.jsx`
```jsx
import { useState } from 'react'

export default function SetupScreen({ onStart }) {
  const [value, setValue] = useState('30')
  const n = parseInt(value, 10)
  const valid = Number.isInteger(n) && n >= 1 && n <= 999

  const submit = (e) => {
    e.preventDefault()
    if (!valid) return
    onStart(n)
  }

  return (
    <form onSubmit={submit} className="card p-8 md:p-12 flex flex-col items-center gap-8 max-w-md w-full">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined fill text-primary-container text-4xl">casino</span>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-primary">뚝딱 번호뽑기</h1>
      </div>
      <p className="text-lg text-on-secondary-container text-center">
        1부터 몇 번까지 뽑을까요?
      </p>
      <div className="flex items-end gap-3">
        <span className="text-xl font-display font-bold text-secondary">1 ~</span>
        <input
          type="number"
          min="1"
          max="999"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="font-display font-extrabold text-3xl text-center w-32 px-3 py-2 bg-white border-2 border-on-secondary-fixed rounded-xl shadow-[0_4px_0_0_#0a1a3a] focus:outline-none focus:translate-y-[-1px] focus:shadow-[0_5px_0_0_#0a1a3a] transition-all"
          autoFocus
        />
        <span className="text-xl font-display font-bold text-secondary">번</span>
      </div>
      <button
        type="submit"
        className={`btn-primary text-xl w-full max-w-xs ${valid ? '' : 'is-disabled'}`}
      >
        <span className="material-symbols-outlined fill">play_arrow</span>
        시작하기
      </button>
      <p className="text-sm text-on-secondary-container opacity-70 text-center">
        뽑기 화면에서 <b>스페이스바</b>로도 뽑을 수 있어요
      </p>
    </form>
  )
}
```

### `src/components/PickScreen.jsx`
```jsx
import SlotBox from './SlotBox.jsx'
import HistoryGrid from './HistoryGrid.jsx'

export default function PickScreen({ max, pool, history, rolling, current, onPick, onReset }) {
  const done = pool.length === 0 && !rolling
  const remain = pool.length
  const pickDisabled = rolling || done

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-canvas">
      <div className="flex items-center justify-between w-full gap-3">
        <div className="card px-4 py-2 font-display font-bold text-base md:text-lg flex items-center gap-2">
          <span className="text-on-secondary-container">남은</span>
          <span className="text-primary-container text-xl md:text-2xl">{remain}</span>
          <span className="text-on-secondary-container">/ {max}</span>
        </div>
        <button onClick={onReset} className="btn-secondary">
          <span className="material-symbols-outlined">restart_alt</span>
          전체 리셋
        </button>
      </div>

      <SlotBox current={current} rolling={rolling} done={done && current == null} />

      <button
        onClick={onPick}
        className={`btn-primary text-2xl md:text-3xl py-5 w-full max-w-md ${pickDisabled ? 'is-disabled' : ''}`}
      >
        <span className="material-symbols-outlined fill text-3xl">
          {done ? 'check_circle' : rolling ? 'pause_circle' : 'play_circle'}
        </span>
        {done ? '모두 뽑았어요' : rolling ? '멈추기!' : '뽑기 (Space)'}
      </button>

      <div className="flex items-center gap-2 text-on-secondary-container opacity-70">
        <span className="material-symbols-outlined text-sm">keyboard</span>
        <p className="text-xs font-bold tracking-widest uppercase">스페이스바로도 뽑을 수 있어요</p>
      </div>

      <div className="w-full card p-4 mt-2">
        <div className="text-sm text-on-secondary-container opacity-70 mb-3 text-center font-bold">
          뽑은 번호 기록 (최신 → 과거)
        </div>
        <HistoryGrid history={history} />
      </div>
    </div>
  )
}
```

### `src/components/SlotBox.jsx`
```jsx
export default function SlotBox({ current, rolling, done }) {
  const stateClass = rolling
    ? 'rolling'
    : done
    ? 'done'
    : current != null
    ? 'popped'
    : ''
  const display = done ? '끝!' : current != null ? current : '?'
  return (
    <div className="relative flex justify-center items-center w-full min-h-[320px] md:min-h-[400px]">
      <div className="hero-glow" aria-hidden="true" />
      <h1
        key={`${current}-${rolling}`}
        className={`hero-number text-[7rem] md:text-[10rem] lg:text-[12rem] z-10 ${stateClass}`}
      >
        {display}
      </h1>
    </div>
  )
}
```

### `src/components/HistoryGrid.jsx`
```jsx
export default function HistoryGrid({ history }) {
  if (history.length === 0) {
    return (
      <div className="text-on-secondary-container opacity-50 text-sm text-center">
        아직 뽑은 번호가 없어요
      </div>
    )
  }
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {history.map((n, i) => (
        <div key={`${n}-${i}`} className={`chip ${i === 0 ? 'latest' : ''}`}>
          {n}
        </div>
      ))}
    </div>
  )
}
```

### `src/components/Footer.jsx`
```jsx
export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t-2 border-outline-variant w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 px-6 py-5 w-full max-w-canvas mx-auto">
        <span className="text-sm text-on-secondary-container">
          © 2026 무궁무진클래스 · 용쌤
        </span>
        <a
          href="https://mumuclass.kr"
          target="_blank"
          rel="noreferrer"
          className="text-sm font-bold text-primary hover:text-primary-container transition-colors"
        >
          mumuclass.kr
        </a>
      </div>
    </footer>
  )
}
```

---

## 7. 핵심 로직 메모

### 뽑기 알고리즘 (`App.jsx`)
1. `start(n)` → `pool = [1..n]`, `history = []`, `mode = 'picking'`
2. `pick()`:
   - `picked = pool[random]` (정답 미리 결정)
   - 70ms 간격으로 `setInterval` 돌리며 풀에서 랜덤 번호 깜빡임 + `playTick()`
   - 1200ms 후 `setTimeout`: interval 정리, `current = picked`, `pool`에서 제거, `history`에 prepend, `playWin()`
3. 스페이스바 키 핸들러는 `mode === 'picking'`일 때만 등록
4. 언마운트/리셋 시 interval cleanup

### 상태 머신
- `mode`: `'setup'` ↔ `'picking'`
- `rolling`: true일 때 버튼 disabled (`.is-disabled`), `SlotBox`는 `rolling` 클래스 (블러+쉐이크)
- `done`: `pool.length === 0 && !rolling` — 버튼 라벨 "모두 뽑았어요", SlotBox에 "끝!"

### 효과음
- `playTick`: 880Hz 사각파 40ms (롤링 중 매 깜빡임)
- `playWin`: C-E-G-C-G-C 6음 멜로디 (square, 100ms 간격)
- AudioContext는 lazy 초기화 + 사용 시 resume (브라우저 정책)

---

## 8. 금지 / 필수

### 금지
- 픽셀 폰트, `image-rendering: pixelated`
- `border-radius: 0`, 사선 그림자 (예: `4px 4px`)
- 진한 단색 빨강 winner — 큰 숫자는 오렌지 + 글로우
- 인라인 스타일, native `disabled`
- 라이브러리 임의 추가

### 필수
- 컨테이너: `max-w-canvas` (800px) `mx-auto`
- 푸터: `© 2026 무궁무진클래스 · 용쌤 → mumuclass.kr`
- 호버/액티브 시 Y축 이동 (눌림 피드백)
- Material Symbols는 의미 있는 위치에만 (장식 X)

---

## 9. 빌드 & 배포

```bash
npm run dev      # http://localhost:5173 — dev/index.html을 진입점으로 서빙
npm run build    # 루트 index.html에 단일 HTML로 출력 (JS/CSS 인라인, 더블클릭 실행 가능)
```

**더블클릭 실행**: 빌드 후 루트 `index.html`을 USB·바탕화면 어디든 옮겨 더블클릭만 하면 됨. 서버·터미널 불필요.

Vercel: 리포 연결 → 자동 감지 (vite preset). `vercel.json`이 SPA fallback 처리. 빌드 결과가 루트 `index.html`이라 Vercel도 그대로 서빙 가능.

---

## 10. 재현 절차 요약

1. `npm create vite@latest dd-pick -- --template react` → 더미 파일 정리
2. `npm install -D tailwindcss@^3 postcss autoprefixer vite-plugin-singlefile` + `npx tailwindcss init -p`
3. `mkdir dev` → Vite가 생성한 루트 `index.html`을 `dev/index.html`로 이동하고 `script src`를 `../src/main.jsx`로 수정
4. `vite.config.js`를 위 내용으로 교체 (`root: 'dev'`, `outDir: '../'`, `viteSingleFile()`, `base: './'`)
5. `tailwind.config.js` 위 내용으로 교체, `postcss.config.js` 확인
6. `public/favicon.svg` 생성
7. `src/index.css` 전체 교체
8. `src/main.jsx`, `src/App.jsx` 교체
9. `src/lib/sfx.js`, `src/components/*.jsx` 5개 파일 생성
10. `vercel.json` 추가
11. `npm run dev`로 확인 → 시작 화면 → 뽑기 → 스페이스바 동작 → 리셋
12. `npm run build` → 루트 `index.html` 생성 → 더블클릭으로 실행 확인

검수 포인트:
- [ ] 배경 그라데이션이 보이는가 (App 최상위에 `bg-surface` 없어야 함)
- [ ] 헤더가 sticky + 반투명으로 그라데이션 살짝 비치는가
- [ ] 버튼 hover/active Y축 이동 + 그림자 토글
- [ ] 30 입력 → 시작 → 뽑기 1.2초 후 큰 숫자 + 멜로디
- [ ] 같은 번호 중복 안 나오는가
- [ ] 모두 뽑으면 "끝!" + 버튼 비활성
- [ ] 푸터 mumuclass.kr 링크 새 탭

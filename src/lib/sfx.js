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

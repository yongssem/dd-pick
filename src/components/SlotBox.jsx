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

export default function SlotBox({ current, rolling, done }) {
  const stateClass = rolling ? 'slot-rolling' : current != null ? 'slot-pop' : ''
  const display = done ? '끝!' : current != null ? current : '?'
  return (
    <div className="slot-frame">
      <div
        key={`${current}-${rolling}`}
        className={`slot-number ${stateClass}`}
      >
        {display}
      </div>
    </div>
  )
}

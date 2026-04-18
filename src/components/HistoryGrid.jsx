export default function HistoryGrid({ history }) {
  if (history.length === 0) {
    return (
      <div className="text-pixel-dark opacity-50 text-sm">
        아직 뽑은 번호가 없어요
      </div>
    )
  }
  return (
    <div className="flex flex-wrap justify-center gap-2 max-w-3xl">
      {history.map((n, i) => (
        <div key={`${n}-${i}`} className={`history-tile ${i === 0 ? 'latest' : ''}`}>
          {n}
        </div>
      ))}
    </div>
  )
}

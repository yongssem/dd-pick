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

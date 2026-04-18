import SlotBox from './SlotBox.jsx'
import HistoryGrid from './HistoryGrid.jsx'

export default function PickScreen({ max, pool, history, rolling, current, onPick, onReset }) {
  const done = pool.length === 0 && !rolling
  const remain = pool.length
  const pickDisabled = rolling || done

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-3xl">
      <div className="flex items-center justify-between w-full">
        <div className="pixel-box px-4 py-2 text-lg">
          남은 번호 <b className="text-pixel-winner">{remain}</b> / {max}
        </div>
        <button onClick={onReset} className="pixel-btn secondary text-base">
          전체 리셋
        </button>
      </div>

      <SlotBox current={current} rolling={rolling} done={done && current == null} />

      <button
        onClick={onPick}
        className={`pixel-btn text-2xl px-10 py-4 ${pickDisabled ? 'is-disabled' : ''}`}
      >
        {done ? '모두 뽑았어요' : rolling ? '뽑는 중...' : '뽑기 (Space)'}
      </button>

      <div className="w-full pixel-box p-4 mt-2">
        <div className="text-sm text-pixel-dark opacity-70 mb-3 text-center">
          뽑은 번호 기록 (최신 → 과거)
        </div>
        <HistoryGrid history={history} />
      </div>
    </div>
  )
}

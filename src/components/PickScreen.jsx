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

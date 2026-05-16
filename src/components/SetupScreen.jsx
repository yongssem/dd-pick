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

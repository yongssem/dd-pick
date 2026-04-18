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
    <form onSubmit={submit} className="pixel-box p-8 md:p-12 flex flex-col items-center gap-8 max-w-md w-full">
      <h1 className="text-4xl md:text-5xl text-pixel-dark">뚝딱 번호뽑기</h1>
      <p className="text-lg text-pixel-dark opacity-80 text-center">
        1부터 몇 번까지 뽑을까요?
      </p>
      <div className="flex items-end gap-3">
        <span className="text-xl">1 ~</span>
        <input
          type="number"
          min="1"
          max="999"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="pixel-input"
          autoFocus
        />
        <span className="text-xl">번</span>
      </div>
      <button
        type="submit"
        className={`pixel-btn ${valid ? '' : 'is-disabled'}`}
      >
        시작하기
      </button>
      <p className="text-sm text-pixel-dark opacity-60 text-center">
        뽑기 화면에서 <b>스페이스바</b>로도 뽑을 수 있어요
      </p>
    </form>
  )
}

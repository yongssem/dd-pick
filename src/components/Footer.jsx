export default function Footer({ showUpdates }) {
  return (
    <footer className="bg-surface-container-low border-t-2 border-outline-variant w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 px-6 py-5 w-full max-w-canvas mx-auto">
        {showUpdates && (
          <details className="max-w-sm text-sm text-on-secondary-container">
            <summary className="cursor-pointer py-2 font-bold focus-visible:outline-2 focus-visible:outline-primary">
              업데이트 내역 · <time dateTime="2026-12-02">2026.12.02</time>
            </summary>
            <ul className="mb-1 list-disc space-y-1 pl-4 leading-relaxed">
              <li>첫 화면에서 마지막 업데이트 날짜와 내역을 볼 수 있어요.</li>
              <li><time dateTime="2026-05-16">2026.05.16</time> · 번호뽑기 설정과 결과 화면을 다듬었어요.</li>
            </ul>
          </details>
        )}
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

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t-2 border-outline-variant w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 px-6 py-5 w-full max-w-canvas mx-auto">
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

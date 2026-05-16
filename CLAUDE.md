# 뚝딱 번호뽑기 · 디자인 톤

픽셀 아트 → **모던 Material 3 + 오프셋 솔리드 그림자** (neo-brutalism lite)로 갈아탐.

## 폰트
- **헤드라인/숫자**: Plus Jakarta Sans (700/800)
- **본문/버튼 라벨**: Be Vietnam Pro (400/500/700)
- **아이콘**: Material Symbols Outlined (FILL 토글 사용)
- 로드는 `index.html`에서 Google Fonts CDN

## 색상 팔레트 (Tailwind 토큰)

| 토큰 | HEX | 용도 |
|---|---|---|
| `primary` | `#885200` | 로고/헤더 텍스트 (브라운) |
| `primary-container` | `#ff9f0a` | 메인 버튼 배경, 큰 숫자 (오렌지) |
| `secondary` | `#4f5e81` | 보조 텍스트, 보더 (네이비-블루) |
| `on-secondary-fixed` | `#0a1a3a` | **메인 그림자 색** + 버튼 글자 (딥 네이비) |
| `on-secondary-container` | `#4e5d80` | 본문 보조 |
| `surface` | `#f8f9fa` | 페이지 배경 |
| `surface-container-low` | `#f3f4f5` | 푸터 배경 |
| `outline-variant` | `#dac3ad` | 푸터 보더 |
| `error` | `#ba1a1a` | 오류 (현재 미사용) |

## 모양 규칙
- **border-radius**: `rounded-xl` (0.75rem) 기본 / 아이콘 버튼은 `rounded-full`
- **border**: `2px solid #0a1a3a` (primary) 또는 `2px solid #4f5e81` (secondary)
- **그림자 (오프셋 솔리드 — 사선 X, 수직 Y만)**:
  - primary 버튼/카드: `0 8px 0 0 #0a1a3a`
  - secondary 버튼: `0 4px 0 0 #4f5e81`
  - 헤더 sticky: `0 4px 0 0 #4f5e81`

## 인터랙션 (트랜지션 0.15s ease)
- **hover**: `translateY(-2px)` + 그림자 2px 증가
- **active**: `translateY(8px)` (또는 4px) + 그림자 제거 → "푹 눌리는" 느낌
- **disabled**: `is-disabled` 클래스 (opacity-50 + pointer-events-none, native disabled 금지)

## 핵심 클래스 (`src/index.css`)
- `.btn-primary` — 오렌지 + 네이비 8px 그림자
- `.btn-secondary` — 화이트 + 시컨더리 4px 그림자
- `.icon-btn` — 원형 아이콘 버튼
- `.card` — 화이트 카드 + 8px 그림자
- `.chip` / `.chip.latest` — 둥근 알약 (최신은 오렌지 채움)
- `.hero-number` — Plus Jakarta 800, text-shadow 글로우, rolling/popped/done 상태
- `.hero-glow` — 큰 숫자 뒤 blur(100px) 배경

## 검증된 컴포넌트
- `App.jsx` — sticky 헤더 (로고 클릭 = 홈) + 메인 + 푸터
- `SetupScreen` — 카드 안 숫자 입력 + 시작 버튼
- `PickScreen` — 남은 칩 + 슬롯 숫자 + 큰 액션 버튼 + 기록 카드
- `SlotBox` — 큰 숫자 (텍스트 글로우, rolling 시 블러+쉐이크)
- `HistoryGrid` — 알약 칩 wrap, 최신 = 오렌지
- `Footer` — 무궁무진클래스 © + mumuclass.kr

## 금지 사항
- ❌ Galmuri11, 픽셀 폰트, `image-rendering: pixelated`
- ❌ `border-radius: 0`, 사선 그림자 (4px 4px)
- ❌ 진한 단색 빨강 (winner) — 큰 숫자는 오렌지 + 글로우로 표현
- ❌ smooth 외 animation steps(), 픽셀 흔들림
- ❌ 인라인 스타일, native `disabled`
- ❌ 라이브러리 임의 추가 (사전 보고)

## 필수
- ✅ 컨테이너 폭: `max-w-canvas` (800px) mx-auto
- ✅ 푸터: `© 2026 무궁무진클래스 · 용쌤 → mumuclass.kr`
- ✅ Material Symbols는 의미 있는 위치에만 (장식 X)
- ✅ 호버/액티브 시 Y축 이동으로 "누름" 피드백

## 레퍼런스
- Material 3 컬러 시스템 변형
- 오프셋 솔리드 그림자 (neo-brutalism lite)

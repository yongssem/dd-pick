## 디자인 톤 (픽셀 아트 스타일 통일)

### 폰트
- Galmuri11 (픽셀 한글 폰트) CDN 사용
```html
<link href="https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2107@1.1/Galmuri11.woff2" rel="stylesheet">
<style>
  @font-face {
    font-family: 'Galmuri11';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2107@1.1/Galmuri11.woff2') format('woff2');
  }
  * { font-family: 'Galmuri11', monospace !important; }
</style>
```

### 색상 팔레트
- 메인: #FF9500 (오렌지)
- 서브: #4A90E2 (하늘)
- 배경: #FFF8F0 (크림)
- 당첨 색: #FF3B30 (빨강)
- 글자: #1A2A4A
- 그림자: #000000

### 픽셀 스타일 CSS (필수 적용)
```css
:root {
  --pixel-primary: #FF9500;
  --pixel-accent: #4A90E2;
  --pixel-bg: #FFF8F0;
  --pixel-winner: #FF3B30;
  --pixel-dark: #1A2A4A;
  --pixel-shadow: #000000;
}
* {
  font-family: 'Galmuri11', monospace !important;
  image-rendering: pixelated;
}
.pixel-btn {
  border: 3px solid var(--pixel-dark);
  box-shadow: 4px 4px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  transition: all 0.1s steps(2);
  cursor: pointer;
  padding: 12px 24px;
  background: var(--pixel-primary);
  color: var(--pixel-dark);
  font-weight: bold;
}
.pixel-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--pixel-shadow);
}
.pixel-btn:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--pixel-shadow);
}
.pixel-box {
  border: 3px solid var(--pixel-dark);
  box-shadow: 4px 4px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  background: white;
}
.pixel-input {
  border: 3px solid var(--pixel-dark);
  box-shadow: inset 2px 2px 0 rgba(0,0,0,0.1);
  border-radius: 0 !important;
  padding: 10px;
  background: white;
}
```

### 슬롯머신 애니메이션 (픽셀 스타일)
```css
@keyframes slot-roll {
  0% { transform: translateY(0); }
  100% { transform: translateY(-100%); }
}
.slot-animation {
  animation: slot-roll 0.1s steps(5) infinite;
}
.slot-stopping {
  animation: slot-roll 0.3s steps(3) infinite;
}
.slot-stopped {
  animation: none;
  transform: scale(1.2);
  transition: transform 0.2s steps(3);
}
```

### 당첨 디스플레이
- 당첨 번호/이름: 10rem (초대형)
- 색상: var(--pixel-winner)
- 테두리: 5px solid var(--pixel-dark)

### 금지 사항
❌ border-radius X
❌ smooth 애니메이션 X (반드시 steps() 사용)
❌ Pretendard X
❌ 그라디언트 X
❌ rounded 클래스 X
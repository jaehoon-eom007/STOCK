# StockLens — 주식 대시보드

## 📁 파일 구조

```
stock-dashboard/
├── index.html                  ← 대시보드 본체
├── netlify.toml                ← Netlify 설정
└── netlify/
    └── functions/
        └── proxy.js            ← Yahoo Finance CORS 프록시
```

---

## 🚀 배포 방법 (GitHub + Netlify, 권장)

### 1단계 — GitHub 저장소 만들기

```bash
git init
git add .
git commit -m "StockLens 초기 배포"
```

GitHub.com에서 새 저장소 만들고:
```bash
git remote add origin https://github.com/내아이디/stocklens.git
git push -u origin main
```

### 2단계 — Netlify 연결

1. [app.netlify.com](https://app.netlify.com) 접속
2. **"Add new site" → "Import an existing project"**
3. GitHub 연결 → 저장소 선택
4. Build 설정은 그대로 (자동 감지)
5. **"Deploy site"** 클릭

→ 약 1분 후 `https://이름.netlify.app` 주소 생성

배포 후엔 GitHub에 push할 때마다 자동으로 업데이트됩니다.

---

## ⚡ 속도 구조

```
로컬 파일(file://) 로 열 때:
  브라우저 → allorigins.win / corsproxy.io (외부, 1~3초)

Netlify 배포 후:
  브라우저 → /.netlify/functions/proxy (내 서버, 0.2~0.5초)
             → Yahoo Finance
```

Netlify Functions는 무료 플랜 기준 월 125,000회 제공 → 개인 사용에 충분합니다.

---

## 📊 데이터 출처

- **Yahoo Finance** (비공식 API, API 키 불필요)
- 미국 주식: 실시간
- 한국 주식: 15분 지연 (KRX 정책)
- EPS, PER, PBR, ROE, 배당수익률, 52주 고저가, 베타

---

## ➕ 기능 확장

### 종목 추가
`CFG.STOCKS` 배열에 추가:
```javascript
{t:'000100', n:'유한양행', e:'KOSPI'},
```

### 매크로 지표 추가
`CFG.MACRO` 배열에 추가:
```javascript
{id:'jpy_krw', lbl:'JPY/KRW', icon:'🇯🇵', cls:'mfx'},
```

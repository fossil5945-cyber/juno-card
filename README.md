# JUNO COMMERCE — 디지털 명함

김준호 · JUNO COMMERCE 대표의 모바일 웹 명함.
2026-11-29 확정 인쇄 명함 **v6 FINAL(샴페인 골드 & 옵시디언)** 디자인으로 리뉴얼했습니다.

- https://fossil5945-cyber.github.io/juno-card/

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 명함 페이지 전체 (스타일·스크립트 포함, 외부 의존 없음) |
| `manifest.webmanifest` | PWA 매니페스트 — 홈 화면 추가 시 `JUNO 명함` 앱으로 설치 |
| `sw.js` | 서비스 워커. 페이지는 네트워크 우선, 자산은 캐시 우선 |
| `icon-192.png` · `icon-512.png` · `icon-512-maskable.png` · `apple-touch-icon.png` | 앱 아이콘 |
| `juno.vcf` | 연락처 파일 (UTF-8, CRLF, vCard 3.0) |
| `qr-contact.svg` | 연락처 저장 QR (내용 = `juno.vcf` 와 동일, ECC M 65모듈) |
| `qr-pickle.svg` | (레거시) Pickle 연결 QR — `pickle://user?user_id=…` (`@aistudio`, ECC M 37모듈). 페이지 탭에서는 빠지고 연락처 패널의 `@aistudio` 행만 남음 |
| `qr-aispacepluss.svg` | 공간더하기 홈페이지 QR — `https://aispacepluss.com` (ECC M 25모듈, 오른쪽 탭) |
| `juno_lockscreen_qr.png` | 잠금화면·갤러리용 QR 명함 (1080×1920) |
| `og.png` → `og.jpg` | 공유 미리보기 (1200×630) |
| `assets/juno-wordmark.webp` · `.png` | 확정 `JUNO` 골드 워드마크 (투명) |
| `assets/aff-studio.png` · `aff-story.png` · `aff-aicenter.png` | 계열사 로고 (인쇄 명함 v6와 같은 자산) |
| `assets/fonts/` | Pretendard + 이름·직함용 서체 서브셋 |

## 디자인 기준

인쇄 명함 `downloads/business-card/v6/juno_card_v6_executive_final.pdf` 를 기준으로 색·서체·비례를 맞췄습니다.

| 요소 | 값 |
|---|---|
| 바탕 | 옵시디언 `#0D0E12` ~ `#14151B`, 상단 골드 글로우 |
| 포인트 | 샴페인 골드 `#D4AF37` / `#E5C97B` |
| 이름 | KCC 김환기체 (인쇄와 같은 서체), 크림 `#F5EFE3` |
| 영문 이름 | Alex Brush |
| `대표` | Noto Serif KR · 골드 |
| `CEO` | Cormorant Garamond Italic |
| QR 판 | 크림 아이보리 `#F5EFE3` + 검정 모듈 (인쇄 명함 QR과 같은 배색) |

## 현장 사용

- 첫 화면: 명함 앞면 → **QR 두 개를 탭으로 전환**해 바로 스캔. QR을 누르면 전체 화면으로 커집니다.
- `연락처 저장` 버튼 → `juno.vcf` 로 연락처 앱 연결.
- `명함 공유` → Web Share API, 미지원 환경은 링크 복사.
- 홈 화면에 추가하면 앱처럼 열리고(standalone), 신호가 약해도 서비스 워커 캐시로 뜹니다.
  아이콘을 길게 눌러 **QR 바로 열기**(`?qr=1`) 단축키 사용 가능.
- 잠금화면용 이미지: `juno_lockscreen_qr.png` — 페이지 하단 "잠금화면용 QR 저장"에서도 받을 수 있습니다.

## 서체 라이선스

- KCC 김환기체 — 한국저작권위원회 CCL 저작자표시(CC BY), 상업·변경 가능 (출처 표기)
- Alex Brush · Cormorant Garamond · Noto Serif KR — SIL OFL 1.1
- Pretendard — SIL OFL 1.1

모두 페이지에 쓰인 글자만 서브셋한 woff2(`assets/fonts/`)로 올라가며, 원본 폰트 파일은 배포하지 않습니다.

## 수정할 때

- 이름·직함·연락처는 `index.html` 상단부와 `juno.vcf`, QR은 `make_qr` 스크립트로 함께 갱신해야 서로 어긋나지 않습니다.
- `sw.js`의 `CACHE` 이름(`juno-card-v6-3`)을 올려야 방문자 브라우저의 옛 캐시가 교체됩니다.

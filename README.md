# SHELL WE · marin flower — 판매 사이트 (과제용 시연)

`stripe.press` 의 편집 디자인을 참고해 만든 **과제 제출용 제품 판매 사이트**입니다.
사업자 없이 GitHub Pages 로 바로 공개할 수 있는 **정적 사이트**이고, 빌드 과정은 없습니다.

---

## 1. 무엇이 들어 있나

| 파일 / 폴더 | 내용 |
| --- | --- |
| `index.html` | 전체 페이지 (히어로 → 컬렉션 → 제품 3종 상세 → Craft → Care → 푸터) + 구매 페이지 패널 |
| `css/style.css` | 타이포그래피·레이아웃·구매 페이지·장바구니 드로어·주문서 모달 스타일 |
| `js/site.js` | 3D 패키지 ↔ 구매 페이지 흐름, 장바구니(localStorage), 모의 주문서 |
| `assets/img/` | 초충도 텍스처 3종, 제품 아트 3종, 실물 사진 5장, 워드마크 SVG |
| `assets/fonts/` | EB Garamond · Noto Serif KR · Noto Sans KR · JetBrains Mono (사이트에 쓰인 글자만 서브셋한 woff2) |
| `embeds/morning-glory/` | 나팔꽃 A3 패키지 3D (미니앱 `flower-package` 최신본 + 임베드 모드) |
| `embeds/dianthus/` | 패랭이꽃 A3 패키지 3D (미니앱 `dianthus-package` 최신본 + 임베드 모드) |
| `embeds/celosia/` | 맨드라미 A3 패키지 3D (미니앱 `celosia-package` 최신본 + 임베드 모드) |
| `preview/` | 검증 스크린샷 (데스크톱 1280×800 · 모바일 390×844) |

### 브랜드 / 제품
- 워드마크: **shell we** — 자개를 갈아 내는 방식대로 글자의 위아래를 갈아 낸 로고 (`assets/img/wordmark.svg`, 스티커 아트에서 벡터 추출)
- 제품: `(marin flower) Morning Glory` · `Dianthus` · `Celosia`, 각 **₩39,000**
- 색은 검정 · 오프화이트만 사용합니다 (브랜드 상징색은 반영하지 않음)

---

## 2. 클릭 → 언박싱 → 구매 페이지 → 뒤로가기

```
[홈] 봉인된 3D 패키지 (0%)
   │  패키지 클릭 (또는 [ open & shop ] / 카드의 [ open & shop ] / 상세의 [ 3D로 보기 ])
   ▼
스티커가 떨어지고 → 플랩·날개가 펴지고 → A3 도안판이 빠져나가고
→ 12피스가 조립되고 → 도안판이 사라져 꽃만 남아 회전 (100%)
   │  자동 전환 (약 7초 재생 후)
   ▼
[구매 페이지] #shop/morning-glory   ← 왼쪽(모바일은 위)에 회전하는 꽃, 오른쪽에 제품 정보
   │  [ ← BACK TO BOXES ] 또는 브라우저 뒤로가기
   ▼
같은 스토리보드를 **역재생** (100% → 0%) → 다시 봉인된 패키지
```

- **구매 페이지**: 제목·부제·`₩39,000`·초충도 이야기·설명·구성(A3 하드보드 12피스, 자개 인레이, A3 설명서, `shell we` 스티커, 2mm 폼)·colophon·수량 ±·`[ 담기 + ]`·`[ 바로 주문 ]`
- **URL 규칙**: `#shop/morning-glory` · `#shop/dianthus` · `#shop/celosia`
  - 새로고침·링크 공유로 바로 열면 꽃이 이미 완성된 상태(100%)로 구매 페이지가 열립니다.
  - 뒤로가기는 `history.pushState` / `popstate` 로 처리해서 브라우저 뒤로가기와 버튼이 같은 동작을 합니다.

### 3D 임베드 API (`?embed=1` 일 때만)
- 배경 투명 · 앱 크롬(헤더·탭·슬라이더·푸트바) 숨김 → 사이트의 초충도가 그대로 비칩니다.
- 바깥 페이지는 iframe 하나를 두고 제품을 바꿀 때 `src` 만 교체합니다.
- 미니앱이 노출하는 객체:

| API | 하는 일 |
| --- | --- |
| `__mf.setProgress(0 \| 1)` | 애니메이션 없이 정확히 그 상태로 (0 = 봉인된 박스, 1 = 완성된 꽃) |
| `__mf.playForward(cb)` | 0 → 1 스토리보드 재생 (약 7.2초, 완성되면 꽃이 계속 회전) |
| `__mf.playReverse(cb)` | 현재 → 0 역재생 |
| `__mf.getProgress()` / `isOpen()` | 현재 진행률 / 완성 여부 |
| `__mf.replay()` · `close()` · `pause()` · `resume()` | 처음부터 다시 · 닫기 · 회전 멈춤 · 재개 |

- 부모 페이지로 오는 이벤트(`postMessage`): `{source:'mf', flower, type:'ready' | 'progress' | 'click' | 'done', t, dir}`
- 봉인된 박스를 **클릭하면 임베드가 직접 재생을 시작**하고, 끝나면 `done` 을 보내 사이트가 구매 페이지로 전환합니다.

---

## 3. 로컬에서 보기

```bash
cd shell-we-site
python3 -m http.server 8099
# 브라우저에서 http://127.0.0.1:8099/
```

`file://` 로 열면 iframe·폰트가 막히므로 반드시 로컬 서버로 확인하세요.

---

## 4. GitHub Pages 배포

```bash
cd shell-we-site
git init
git add .
git commit -m "SHELL WE · marin flower storefront"
git branch -M main
git remote add origin https://github.com/shyeokj0101-bit/<repo-name>.git
git push -u origin main
```

그다음 저장소 → **Settings → Pages**
- Source: `Deploy from a branch`
- Branch: `main` / 폴더: `/ (root)`
- 잠시 뒤 `https://shyeokj0101-bit.github.io/<repo-name>/` 로 열립니다.

> `index.html` 이 저장소 루트에 있어야 합니다. `shell-we-site/` 폴더 자체를 저장소로 만들거나,
> 상위 저장소에 올릴 때는 Pages 폴더를 `/shell-we-site` 로 지정하세요.
> `.nojekyll` 파일이 들어 있어 Jekyll 처리를 건너뜁니다.

---

## 5. 나중에 바꿀 곳

1. **패키지 3D 최신본 반영** — `scratch-site/build_embeds.py` 가 세 미니앱(`flower-package`, `dianthus-package`, `celosia-package`)을 읽어
   `embeds/` 를 다시 만듭니다 (임베드 모드 + `__mf` 브리지 자동 삽입).

   ```bash
   python3 scratch-site/build_embeds.py
   ```
2. **가격 / 문구** — `js/site.js` 의 `PRODUCTS[*]` (구매 페이지 문구·구성·colophon), `index.html` 의 각 제품 상세 문구.
3. **구매 페이지 레이아웃** — `css/style.css` 의 `click → unboxing → purchase page` 블록.

---

## 6. 시연용이라는 점

- 결제·배송 백엔드가 없습니다. 장바구니는 브라우저 `localStorage` 에만 저장되고,
  주문서는 화면에서만 주문번호를 만들어 보여 줍니다.
- 입력한 배송 정보는 어디로도 전송되지 않습니다.
- 페이지 상단 띠와 푸터, 구매 페이지, 주문 완료 화면에 **assignment demo / 시연용** 표기를 넣었습니다.

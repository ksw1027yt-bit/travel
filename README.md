# 나의 여행 플래너

React + Vite로 만든 여행 플래너입니다. 관광지를 카드로 보고, 날짜별 일정과 예상 경비를 짤 수 있어요. 데이터는 브라우저 LocalStorage에 저장됩니다.

## 실행 방법

```bash
npm install
npm run dev
```

터미널에 나오는 주소(보통 http://localhost:5173)를 브라우저에서 열면 됩니다.

## GitHub Pages 배포

1. GitHub에 새 저장소를 만들고 이 폴더의 코드를 올립니다. 기본 브랜치 이름은 `main`이어야 합니다.
2. 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. `main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 자동으로 빌드하고 배포합니다.
4. Actions 탭에서 진행 상황을 확인할 수 있습니다.

`vite.config.js`의 `base: './'` 설정 덕분에 저장소 이름이 달라도 경로가 깨지지 않습니다.

## 폴더 구조

```
src/
  App.jsx              전체 상태(일정) 관리
  App.css              스타일 (모바일 반응형 포함)
  data/places.js       관광지 데이터 (여기에 장소를 추가할 수 있어요)
  components/
    PlaceCard.jsx      관광지 카드
    Planner.jsx        날짜별 일정 패널
  hooks/
    useLocalStorage.js LocalStorage 저장 훅
```

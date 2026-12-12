# 차단기 사용량 계산기 (Circuit Breaker Usage Calculator)

차단기 용량(전류 A)과 전압(V)에 맞춰 사용 가능한 전력(kW) 및 추천 전선 굵기(SQ/mm²)를 계산해주는 웹 애플리케이션입니다.

## 🚀 GitHub Pages 배포 가이드

이 프로젝트는 **GitHub Pages**에 바로 배포되어 동작하도록 설정되어 있습니다.

### 방법 1: GitHub Actions 자동 배포 (권장)
1. 이 저장소를 GitHub에 Push합니다.
2. GitHub 저장소의 **Settings** > **Pages** 페이지로 이동합니다.
3. **Build and deployment** 섹션의 **Source**를 **`GitHub Actions`**로 선택합니다.
4. `main` (또는 `master`) 브랜치에 푸시가 완료되면 `.github/workflows/deploy.yml` 파일에 의해 자동으로 빌드 및 배포가 진행됩니다.

---

### 방법 2: npm run deploy 수동 배포
터미널에서 아래 명령어를 실행하면 `gh-pages` 브랜치로 자동 빌드 및 배포됩니다:

```bash
npm run deploy
```

*(이후 GitHub 저장소 **Settings** > **Pages**에서 Source를 `Deploy from a branch`로 지정하고 `gh-pages` 브랜치를 선택합니다.)*

---

## 💻 로컬 개발 환경 실행

```bash
# 패키지 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드 테스트
npm run build
```

## 🛠️ 기술 스택
- React 19
- TypeScript
- Vite
- Tailwind CSS

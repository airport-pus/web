<p align="left">
  <a href="https://sandeul-team.github.io/web/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Sandeul-Team/.github/main/profile/assets/sandeul-dark.svg">
      <img src="https://raw.githubusercontent.com/Sandeul-Team/.github/main/profile/assets/sandeul.svg" width="184" alt="Sandeul">
    </picture>
  </a>
</p>

### 나만의 든든한 공항 비서

집을 나서기 전, 공항 주차장의 빈자리와 보안검색 대기 시간을 확인해 보세요.<br>
채팅 한 줄로 출발 알림을 설정하고, 친구와 여행 일정도 나눌 수 있어요.

[산들 둘러보기 ↗](https://sandeul-team.github.io/web/)　[산들 팀 ↗](https://github.com/Sandeul-Team)

---

### 출발 알림 미리 보기

[휴대폰 화면](https://sandeul-team.github.io/web/#features)에서 **“출발 한 시간 전에 알려줘”** 옆의 화살표를 눌러 보세요.<br>
도쿄행 비행기 출발을 한 시간 앞두고 산들이 보내는 알림을 볼 수 있어요.

앱은 출시 준비 중이에요. 미리 보기에서는 실제 알림이 예약되지 않아요.

### 로컬에서 실행하기

Node.js 20.9 이상과 npm이 필요해요.

```sh
npm ci
npm run dev
```

브라우저에서 [127.0.0.1:5173](http://127.0.0.1:5173/)을 열어 주세요.

<details>
<summary><strong>페이지 구성과 주요 파일</strong></summary>

Next.js App Router와 TypeScript로 만들었어요. 페이지 구성은 서버 컴포넌트에서, 버튼과 애니메이션은 클라이언트 컴포넌트에서 관리해요.

| 작업 | 파일 |
| --- | --- |
| 첫 화면과 섹션 순서 | [page.tsx](app/page.tsx) |
| 헤더와 준비 중 안내 | [SiteHeader.tsx](app/SiteHeader.tsx) · [Notices.tsx](app/Notices.tsx) |
| 휴대폰과 출발 알림 | [PhoneShowcase.tsx](app/PhoneShowcase.tsx) |
| 기능 소개와 업데이트 | [ServiceOverview.tsx](app/ServiceOverview.tsx) · [SiteInfo.tsx](app/SiteInfo.tsx) |
| 스크롤 애니메이션 | [IntroMotion.tsx](app/IntroMotion.tsx) · [scroll-reveals.ts](src/scroll-reveals.ts) · [intro.css](app/intro.css) |
| 푸터 | [SiteFooter.tsx](app/SiteFooter.tsx) · [site-footer.css](app/site-footer.css) |
| 하늘 디더링과 질감, 지구본 하단 마스크 | [sky-textures.mjs](scripts/sky-textures.mjs) |
| 링크 공유 미리 보기 | [site-metadata.ts](src/site-metadata.ts) · [render-og.mjs](scripts/render-og.mjs) |

</details>

<details>
<summary><strong>빌드와 테스트</strong></summary>

```sh
npx playwright install chromium
npm run check
```

`npm run check`는 코드 형식과 타입을 검사한 뒤 사이트를 빌드해요. 이어서 Playwright가 `127.0.0.1:5175`에서 모바일과 데스크톱 화면을 확인해요.

로고나 캐릭터를 바꿨다면 `node scripts/render-og.mjs`로 [공유 이미지](public/brand/sandeul-og.png)를 다시 만들 수 있어요.

하늘 디더링과 배경 질감, 지구본 하단의 점무늬는 개발 서버를 시작하거나 사이트를 빌드할 때 코드로 생성해요. 생성된 `.generated/sky/` 파일은 Git에서 제외해요. 패턴을 수정했다면 개발 서버를 다시 시작해 주세요.

</details>

<details>
<summary><strong>GitHub Pages에 배포하기</strong></summary>

```sh
npm run build:pages
```

이 명령은 `/web/` 경로에 맞춘 정적 파일을 `.next-pages/`에 만들어요. 폴더 안의 파일을 숨김 파일 `.nojekyll`까지 포함해 `gh-pages` 브랜치의 루트에 게시하세요.

배포할 때는 루트의 [deployment.json](https://sandeul-team.github.io/web/deployment.json)에 `branch`를 `main`으로, `commit`을 빌드에 사용한 커밋의 전체 SHA로 기록해요.

</details>

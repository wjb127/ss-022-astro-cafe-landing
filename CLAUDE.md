# 프로젝트: Astro + Cloudflare Pages + D1 카페/베이커리 랜딩

## 기술 스택
- Astro 5.x (SSR 모드)
- Cloudflare Pages + D1 (SQLite)
- Tailwind CSS 4.x (Vite 플러그인)
- TypeScript

## 프로젝트 구조
```
src/
  components/   → 정적 Astro 컴포넌트 (Header, Hero, Menu, About, Gallery, Footer)
  islands/      → 인터랙티브 컴포넌트 (ContactForm - client:load 대상)
  layouts/      → Layout.astro
  pages/        → 라우팅
  pages/api/    → API 엔드포인트 (inquiry.ts)
  styles/       → global.css (Tailwind)
db/             → D1 스키마 (schema.sql)
```

## 핵심 규칙
- 패키지 매니저: pnpm
- Astro Islands: 인터랙션 필요한 컴포넌트만 client:load
- D1 바인딩: `locals.runtime.env.DB`로 접근
- 빌드: `pnpm build` 성공 필수
- 배포: `npx wrangler pages deploy dist/`

## 디자인 시스템 (60-30-10)
- 60% 배경: #FFF8F0 (bg), #F5E6D3 (bg-dark)
- 30% 포인트: #D4A574 (secondary)
- 10% 강조: #2C1810 (primary), #8B4513 (accent)
- 폰트: Pretendard (본문), Inter (폴백)

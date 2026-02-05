# 프론트엔드 개발자 과제: 애플리케이션 (Directional Challenge)

이 프로젝트는 프론트엔드 개발자 사전 과제 구현 결과물입니다.
제공된 요구사항을 바탕으로 React와 TypeScript를 사용하여 개발되었습니다.

## 프로젝트 실행 방법

이 프로젝트는 `pnpm` 패키지 매니저를 사용하였습니다.

1. **저장소 클론**

   ```bash
   git clone http://github.com/sooros5132/directional-challenge
   cd directional-challenge
   ```

2. **의존성 패키지 설치**

   ```bash
   pnpm install
   # 또는 npm install
   ```

3. **개발 서버 실행**

   ```bash
   pnpm dev
   # 또는 npm run dev
   ```

4. **브라우저 확인**
   주소창에 `http://localhost:3000`을 입력하여 접속합니다.

## 사용한 기술 스택

### 코어

- **프레임워크**: Next.js 16.1.6 (App Router, React 19.2.3)
- **언어**: TypeScript v5
- **스타일링**: Tailwind CSS v4

### 상태 관리

- **전역 상태**: Zustand
- **서버 상태**: SWR
- **데이터 패칭**: Ky

### UI

- **컴포넌트 라이브러리**: Radix UI
- **차트**: Recharts
- **테이블**: TanStack Table
- **아이콘**: Lucide React
- **알림**: Sonner
- **유틸**: date-fns, react-intersection-observer

## 주요 구현 기능

### 1. 게시판

제공된 API를 활용하여 게시글 작성, 수정, 삭제, 조회 기능을 구현하였습니다.

- **검색**: 제목/본문을 대상으로 검색 기능을 지원합니다.
- **컬럼**: 각 컬럼의 너비를 조절할 수 있으며, 원하는 컬럼만 보거나 숨길 수 있습니다.
- **필터링**: 카테고리 별로 게시글을 모아볼 수 있는 필터링 기능을 제공합니다.
- **정렬(Sorting)**: 제목 또는 작성일 기준으로 정렬이 가능합니다.
- **무한 스크롤**: Intersection Observer을 사용하여 무한 스크롤을 구현했습니다.
- **입력 제한(Validation)**: 글자 수 제한, 금칙어 제한이 적용되어 있습니다.

### 2. Mock 데이터 차트

Mock 데이터들을 Recharts로 시각화했습니다.

1. top-coffee-brands, popular-snack-brands
   바 차트와 도넛 차트

2. Weekly Mood & Workout Trend
   스택형 바 차트, 스택형 면적 차트

3. 성과 및 영향 분석 (Multi-Line Chart)
   이중 Y축을 적용한 멀티라인 차트

### 3. 인증 및 보안

`AuthGuard`로 로그인하지 않은 사용자는 게시판 접근을 차단하고 로그인 페이지로 리다이렉트합니다.

## 배포 링크

[https://imaginative-crumble-059bbd.netlify.app/](https://imaginative-crumble-059bbd.netlify.app/)

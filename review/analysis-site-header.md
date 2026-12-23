# 한 메뉴 배열을 PC와 모바일에 전달하기

[전체 지도](analysis-overview.md) · [원본 components/site-header.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/components/site-header.tsx) · `1479b62` · 44줄

여기서 로고와 이동할 주소를 만듭니다. 헤더의 PC 메뉴는 URL을 읽고 모바일 메뉴는 펼침 상태를 관리합니다. 두 UI가 같은 navItems를 받는 구조는 유지할 만합니다.

**함께 읽기**  [data/categories.ts](analysis-categories.md) · [data/profile.ts](analysis-profile.md) · [components/header-nav.tsx](analysis-header-nav.md) · [components/mobile-menu.tsx](analysis-mobile-menu.md) · [components/category-tabs.tsx](analysis-category-tabs.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–8**

```tsx
// 해설 · 1행 link와 3행 Link는 동일 모듈을 가져옵니다. 실제 JSX에서 사용하는 대문자 Link만 남기세요.
import link from "next/link";
import { profile } from "@/data/profile";
import Link from "next/link";
import { categories } from "@/data/categories";
import { HeaderNav, HeaderNavFallback } from "./header-nav";
import { Suspense } from "react";
import { MobileMenu } from "./mobile-menu";

```

**L9–19**

```tsx
// 해설 · 현재 데이터는 분야 4개입니다. 배열을 펼치고 고정 링크 2개를 붙이므로 메뉴는 총 6개입니다.
// 메뉴 다섯 개 — 분야 세 개 + 전체 작업 + 소개

const navItems = [
  ...categories.map((category) => ({
    label: category.label,
    href: `/works?category=${category.id}`,
  })),
  { label: "전체 작업", href: "/works" },
  { label: "소개", href: "/about" },
];

```

**L20–26**

```tsx
// 해설 · fixed와 z-40으로 헤더를 상단에 고정합니다. h-17.5는 기본 간격 기준 70px입니다.
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-background">
      <div
        className="flex h-17.5 items-center gap-3 px-4
      sm:gap-6 lg:gap-10 lg:px-12"
      >
```

**L27–33**

```tsx
// 해설 · 로고 문구는 profile.siteName입니다. uppercase로 영문이 대문자로 보입니다.
        <Link
          href="/"
          className="
        shrink-0 text-2xl font-black uppercase italic tracking-tight text-primary"
        >
          {profile.siteName}
        </Link>
```

**L34–39**

```tsx
// 해설 · md부터 PC 메뉴가 보입니다. 쿼리 준비 전에는 선택 표시가 없는 동일한 목록을 보여 줍니다.
        <nav className="hidden md:block">
          {/* 지금 주소(? 뒤)는 미리 만들어 둘 때 알 수 없어, 그동안 표시 없는 메뉴를 먼저 보여 준다 */}
          <Suspense fallback={<HeaderNavFallback items={navItems} />}>
            <HeaderNav items={navItems} />
          </Suspense>
        </nav>
```

**L40–44**

```tsx
// 해설 · 모바일 컴포넌트도 같은 items를 받고 자체 md:hidden으로 표시 범위를 정합니다.
        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
```

## 개선 제안

두 곳에서 직접 만드는 분야 주소를 한 함수로 통일하면 쿼리 이름이 바뀌어도 한 번만 수정하면 됩니다. 아래 함수를 data/categories.ts에 추가하고 여기와 category-tabs.tsx에서 가져오세요. 메뉴 개수를 적은 주석은 “분야 목록 뒤에 전체 작업과 소개를 붙인다”로 바꾸면 오래 유지됩니다.

```tsx
// data/categories.ts
export function categoryHref(id: string) {
  return `/works?category=${encodeURIComponent(id)}`;
}
// 두 파일의 map 안에서 href: categoryHref(category.id) 사용
```

## 직접 확인하기

화면 폭을 767px, 768px, 1024px로 바꿔 보세요. PC 메뉴가 시작되는 폭에서 로고와 여섯 링크가 겹치면 PC와 모바일의 md 조건을 함께 lg로 옮기는 실험을 해 보세요.

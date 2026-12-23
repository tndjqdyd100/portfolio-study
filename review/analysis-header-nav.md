# 분야 페이지에서 헤더 강조가 사라지는 이유

[전체 지도](analysis-overview.md) · [원본 components/header-nav.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/components/header-nav.tsx) · `1479b62` · 54줄

목록은 제대로 바뀌는데 PC 헤더만 흐리다면 26행과 40행을 함께 보세요. 예컨대 motion 링크의 실제 href는 `/works?category=motion`인데 비교 대상은 문자 그대로 `${pathname}?${query}`입니다.

**함께 읽기**  [components/site-header.tsx](analysis-site-header.md) · [components/mobile-menu.tsx](analysis-mobile-menu.md) · [app/works/page.tsx](analysis-page.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–5**

```tsx
// 해설 · 브라우저의 현재 경로와 쿼리를 읽기 위해 클라이언트 경계를 둡니다.
"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

```

**L6–10**

```tsx
// 해설 · 한 항목은 label과 href 한 쌍입니다. 모바일도 이 타입을 가져갑니다.
export type NavItem = {
  label: string;
  href: string;
};

```

**L11–19**

```tsx
// 해설 · NavList는 메뉴 배열 외에 비교할 주소를 받습니다. null은 아직 선택을 모른다는 표시입니다.
type HeaderNavProps = {
  items: NavItem[];
};

type NavListProps = {
  items: NavItem[];
  currentHref: string | null;
};

```

**L20–25**

```tsx
// 해설 · pathname에는 물음표 뒤가 없습니다. toString은 물음표를 제외한 쿼리를 만듭니다.
// 지금 주소(경로 + ? 뒤)를 읽어 메뉴 목록에 넘긴다.

export function HeaderNav({ items }: HeaderNavProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
```

**L26–29**

```tsx
// 해설 · 큰따옴표 안에서는 변수 치환이 일어나지 않습니다. 쿼리가 없을 때만 pathname이 정상 사용됩니다.
  const currentHref = query ? "${pathname}?${query}" : pathname;
  return <NavList items={items} currentHref={currentHref}></NavList>;
}

```

**L30–35**

```tsx
// 해설 · 임시 UI도 같은 NavList를 사용하므로 메뉴 폭과 순서를 유지합니다.
export function HeaderNavFallback({ items }: HeaderNavProps) {
  return <NavList items={items} currentHref={null} />;
}

// 메뉴 목록 — 16px, 흰색 60%, 지금 페이지는 굵은 흰색(다 만든 사이트에서 잰 값)

```

**L36–41**

```tsx
// 해설 · map이 항목마다 주소를 정확히 비교합니다. 새로고침해도 주소에서 다시 계산됩니다.
function NavList({ items, currentHref }: NavListProps) {
  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => {
        const isCurrent = item.href === currentHref;
        return (
```

**L42–54**

```tsx
// 해설 · 선택 시 굵고 불투명하게, 나머지는 60%로 표시합니다. hover는 일시적으로 색만 바꿉니다.
          <li key={item.href}>
            <Link
              href={item.href}
              className={`text-base leading-none transition-colors hover:text-foreground ${isCurrent ? "font-bold text-foreground" : "text-foreground/60"}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
```

## 개선 제안

우선 26행만 아래처럼 고치세요. 그다음 Link에 `aria-current={isCurrent ? "page" : undefined}`를 추가하세요. 전체 주소 비교는 추적용 쿼리까지 비교합니다. 추가 쿼리가 생기면 종합 문서의 정규화 방식을 적용하세요.

```tsx
const currentHref = query ? `${pathname}?${query}` : pathname;
return <NavList items={items} currentHref={currentHref} />;
```

## 직접 확인하기

PC 폭에서 전체 작업 → 영상 작업 → 모션그래픽 → 뒤로 가기 순서로 움직이세요. 수정 후 강조가 전체 → 영상 → 모션 → 영상으로 바뀌어야 합니다. fallback이 잠깐 표시되는 동안에는 강조가 없는 것이 정상입니다.

[Next.js 공식 문서](https://nextjs.org/docs/app/api-reference/functions/use-search-params)

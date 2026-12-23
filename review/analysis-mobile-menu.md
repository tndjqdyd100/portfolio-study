# 모바일 메뉴 버튼이 열리고 닫히는 과정

[전체 지도](analysis-overview.md) · [원본 components/mobile-menu.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/components/mobile-menu.tsx) · `1479b62` · 50줄

SiteHeader에서 PC와 같은 items를 받습니다. 메뉴를 펼친 상태만 이 컴포넌트가 기억하고, 현재 분야는 주소에 남습니다.

**함께 읽기**  [components/site-header.tsx](analysis-site-header.md) · [components/header-nav.tsx](analysis-header-nav.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–7**

```tsx
// 해설 · 아이콘 두 개는 모양을, Link는 이동을, useState는 상태 저장을 담당합니다.
"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { NavItem } from "./header-nav";

```

**L8–11**

```tsx
// 해설 · NavItem 배열을 입력으로 제한합니다. import type으로 가져와도 됩니다.
type MobileMenuProps = {
  items: NavItem[];
};

```

**L12–15**

```tsx
// 해설 · 처음은 false입니다. setter 호출 후 새 상태로 화면을 다시 그립니다.
export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
```

**L16–19**

```tsx
// 해설 · md부터 바깥 전체가 숨겨집니다. button은 양식 제출 없이 클릭만 처리합니다.
    <div className="ml-auto md:hidden">
      <button
        type="button"
        className=" flex size-11 items-center justify-center "
```

**L20–26**

```tsx
// 해설 · 논리 부정으로 값을 뒤집습니다. 열리면 X, 닫히면 Menu를 표시합니다.
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        {isOpen ? <X size={32} strokeWidth={1} /> : <Menu />}
      </button>

```

**L27–31**

```tsx
// 해설 · 화면 위에서 헤더 높이만큼 띄운 고정 패널입니다. 닫혔을 때 hidden이 true입니다.
      <nav
        className="
      fixed inset-x-0 top-17.5 bottom-0 px-4 bg-background"
        hidden={!isOpen}
      >
```

**L32–50**

```tsx
// 해설 · items를 순회하며 링크를 만듭니다. 링크를 누르면 메뉴를 닫아 다음 화면을 보여 줍니다.
        <ul>
          {items.map((item) => {
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block border-b border-border py-5 text-xl leading-normal font-bold"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
```

## 개선 제안

아이콘만 있는 버튼에 이름을 주고 열림 상태와 패널 ID를 연결하세요. 패널에는 `id="mobile-nav"`와 `overflow-y-auto`를 추가하세요. 메뉴가 길어져도 작은 화면에서 마지막 링크에 접근할 수 있습니다.

```tsx
<button type="button" className="flex size-11 items-center justify-center"
  aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
  aria-expanded={isOpen} aria-controls="mobile-nav"
  onClick={() => setIsOpen(open => !open)}>
  {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
</button>
```

## 직접 확인하기

닫힘 → 열림 → 링크 선택 후 닫힘을 확인하세요. 열린 상태에서 PC 폭으로 키웠다가 다시 줄이면 CSS로만 숨긴 상태가 남을 수 있습니다. 다음 실습으로 Escape로 닫고 버튼에 포커스를 돌려보세요.

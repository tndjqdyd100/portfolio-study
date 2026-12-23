# 선택한 분야가 탭에 표시되는 과정

[전체 지도](analysis-overview.md) · [원본 components/category-tabs.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/components/category-tabs.tsx) · `1479b62` · 37줄

부모가 계산한 current로 어떤 링크를 강조할지 정합니다. 탭을 클릭하면 URL이 바뀌고 WorksPage가 새로운 current를 전달합니다. 별도 useState가 필요 없는 이유입니다.

**함께 읽기**  [app/works/page.tsx](analysis-page.md) · [data/categories.ts](analysis-categories.md) · [components/site-header.tsx](analysis-site-header.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–8**

```tsx
// 해설 · Category는 타입입니다. current?는 선택값이 없어도 된다는 뜻입니다.
import { categories } from "@/data/categories";
import { Category } from "@/types/work";
import Link from "next/link";

type CategoryTabsProps = {
  current?: Category;
};

```

**L9–13**

```tsx
// 해설 · 전체 링크는 고정입니다. ...는 map이 만든 배열을 펼쳐 한 목록으로 합칩니다.
export default function CategoryTabs({ current }: CategoryTabsProps) {
  const tabs = [
    { label: "전체", href: "/works", isCurrent: !current },
    ...categories.map((category) => ({
      label: category.label,
```

**L14–18**

```tsx
// 해설 · 주소에는 id를 넣고 current가 없을 때는 ?.가 undefined를 반환해 안전하게 비교합니다.
      href: `/works?category=${category.id}`,
      isCurrent: category.id === current?.id,
    })),
  ];

```

**L19–23**

```tsx
// 해설 · 좁으면 가로 스크롤을 허용합니다. shrink-0으로 각 항목이 눌리지 않도록 합니다.
  return (
    <nav>
      <ul className="flex gap-1 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => (
          <li key={tab.href} className="shrink-0">
```

**L24–29**

```tsx
// 해설 · scroll={false}는 이동 시 기본 스크롤 조정을 끕니다. 선택과 호버의 배경 농도가 다릅니다.
            <Link
              href={tab.href}
              scroll={false}
              className={`inline-flex h-8.5 items-center rounded-full px-3.25 text-sm leading-none transition-colors 
                ${tab.isCurrent ? "bg-foreground/20 font-bold" : "hover:bg-foreground/10"}`}
            >
```

**L30–37**

```tsx
// 해설 · 사람에게 보이는 값은 label입니다. href는 이동과 key 양쪽에 사용됩니다.
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

## 개선 제안

서로 다른 주소로 이동하는 링크이므로 nav와 Link를 유지하세요. 내비게이션 이름과 현재 위치를 추가하면 색상 차이를 보기 어려운 사람도 선택을 알 수 있습니다. 아래 속성은 기존 className과 함께 사용하세요.

```tsx
// 바깥 nav에는 aria-label="작업 분야" 추가
<Link href={tab.href} scroll={false}
      aria-current={tab.isCurrent ? "page" : undefined}>
  {tab.label}
</Link>
```

## 직접 확인하기

모바일 폭에서 Tab 키로 마지막 3D 작업까지 이동하세요. 가로로 잘린 항목에 초점이 보이는지, 선택한 링크 하나만 aria-current를 갖는지 확인하세요. 전체를 누르면 쿼리가 사라집니다.

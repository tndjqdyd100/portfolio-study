# 분야 이름과 주소를 분리하는 이유

[전체 지도](analysis-overview.md) · [원본 data/categories.ts](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/data/categories.ts) · `1479b62` · 9줄

id는 URL과 작품을 연결하는 값이고 label은 방문자가 읽는 이름입니다. 배열 순서는 헤더와 탭의 표시 순서에 영향을 줍니다.

**함께 읽기**  [app/works/page.tsx](analysis-page.md) · [components/category-tabs.tsx](analysis-category-tabs.md) · [components/site-header.tsx](analysis-site-header.md) · [data/works.ts](analysis-works.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–3**

```ts
// 해설 · Category는 id와 label이 문자열인 객체입니다. 주석의 세 가지는 현재 네 가지와 다릅니다.
import { Category } from "@/types/work";

// 작업 분야 세 가지
```

**L4–6**

```ts
// 해설 · Category[]는 같은 모양의 객체 배열입니다. video와 motion은 작품 데이터에서도 같은 값으로 쓰입니다.
export const categories: Category[] = [
  { id: "video", label: "영상 작업" },
  { id: "motion", label: "모션그래픽" },
```

**L7–9**

```ts
// 해설 · 하이픈을 포함한 id도 문자열입니다. 3d-blender는 등록되어 있으나 연결된 작품이 없습니다.
  { id: "detail-page", label: "상세페이지" },
  { id: "3d-blender", label: "3D 작업" },
];
```

## 개선 제안

현재 Work.category가 string이므로 오타도 통과합니다. 선언을 아래처럼 바꾸고 types/work.ts에서 Work.category를 CategoryId로 좁힐 수 있습니다. 순환 참조를 피하려면 공통 타입 모듈에 ID 목록을 놓거나 타입 전용 참조를 사용하세요.

```ts
export const categories = [
  { id: "video", label: "영상 작업" },
  { id: "motion", label: "모션그래픽" },
  { id: "detail-page", label: "상세페이지" },
  { id: "3d-blender", label: "3D 작업" },
] as const satisfies readonly Category[];

export type CategoryId = (typeof categories)[number]["id"];
```

## 직접 확인하기

모션그래픽의 label만 “모션 디자인”으로 변경해 보세요. PC·모바일 메뉴, 탭, 제목이 바뀌어도 주소와 5개 결과가 유지되어야 합니다. id를 변경하면 기존 링크와 works 데이터도 이관해야 합니다.

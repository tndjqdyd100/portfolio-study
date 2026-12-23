# 주소 하나로 제목·탭·작업 목록 바꾸기

[전체 지도](analysis-overview.md) · [원본 app/works/page.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/app/works/page.tsx) · `1479b62` · 47줄

예를 들어 `/works?category=motion`을 열면 category는 문자열 motion, current는 모션그래픽 객체입니다. 공개작 17개 중 5개가 visible에 남고, 같은 결과로 개수와 카드가 함께 바뀝니다.

**함께 읽기**  [data/categories.ts](analysis-categories.md) · [data/works.ts](analysis-works.md) · [components/category-tabs.tsx](analysis-category-tabs.md) · [components/poster-card.tsx](analysis-poster-card.md) · [app/works/loading.tsx](analysis-loading.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–6**

```tsx
// 해설 · 화면 두 개와 데이터 두 곳을 가져옵니다. 돌아가기에는 next/link의 기본 내보내기를 씁니다.
import CategoryTabs from "@/components/category-tabs";
import PosterCard from "@/components/poster-card";
import { categories } from "@/data/categories";
import { getPublishedworks } from "@/data/works";
import Link from "next/link";

```

**L7–9**

```tsx
// 해설 · PageProps가 주소에 맞는 입력 타입을 제공합니다. await로 쿼리를 꺼내고 find로 첫 일치 객체를 찾습니다.
export default async function WorksPage({ searchParams }: PageProps<"/works">) {
  const { category } = await searchParams;
  const current = categories.find((item) => item.id === category);
```

**L10–14**

```tsx
// 해설 · 먼저 비공개를 제외하고 정렬합니다. current가 없으면 공개 배열을 그대로 사용합니다.
  const works = getPublishedworks();
  const visible = current
    ? works.filter((work) => work.category === current.id)
    : works;

```

**L15–20**

```tsx
// 해설 · 세로 배치와 상단 여백을 설정합니다. 큰 화면에서는 좌우 여백과 제목 크기가 커집니다.
  return (
    <div className="flex flex-col gap-6 px-4 pt-31.5 lg:px-12">
      <h1 className="text-3xl leading-tight font-extrabold lg:text-5xl">
        {current ? current.label : "전체 작업"}
      </h1>

```

**L21–27**

```tsx
// 해설 · 탭에는 선택 객체를, 숫자에는 필터 결과의 길이를 전달합니다. {" "}는 공백입니다.
      <CategoryTabs current={current} />

      <p className="text-bas leading-tight text-meta-foregruound lg:text-lg">
        <span className="font-bold text-primary text-xl">{visible.length}</span>{" "}
        개 작업
      </p>

```

**L28–37**

```tsx
// 해설 · 유효한 3D 분야처럼 작품이 없을 때는 전체 목록으로 복귀할 수 있습니다.
      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-md border border-border bg-card px-6 py-20">
          <p className="text-xl leading-normal font-bold lg:text-2xl">냉 무</p>
          <Link
            href="/works"
            className="rounded-full bg-foreground px-6 py-3 font-bold text-background"
          >
            돌아가기
          </Link>
        </div>
```

**L38–47**

```tsx
// 해설 · 작은 화면 2열에서 3·4·6열로 늘어납니다. key는 React의 식별자이고 자식에게 실제로 전달되는 값은 work입니다.
      ) : (
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visible.map((work) => (
            <PosterCard key={work.slug} work={work} />
          ))}
        </div>
      )}
    </div>
  );
}
```

## 개선 제안

23행의 `text-bas`를 `text-base`로 고치세요. `text-meta-foregruound`는 globals.css의 `--color-meta-foregruound`와 철자가 일치합니다. 둘을 함께 foreground로 정리할 때만 아래 이름을 쓰세요. 30행의 “냉 무”는 공개 시 “이 분야에는 아직 공개된 작업이 없어요”로 바꾸면 다음 행동이 분명해집니다.

```tsx
<p className="text-base leading-tight text-meta-foreground lg:text-lg">
  <span className="text-xl font-bold text-primary">{visible.length}</span>
  개 작업
</p>
```

## 직접 확인하기

`?category=3d-blender`는 등록된 분야라 결과가 0개입니다. `?category=typo`와 중복 쿼리 `?category=video&category=motion`은 각각 미등록 문자열과 배열이라 find에 실패해 전체 17개가 표시됩니다. 이 차이를 설명할 수 있다면 find와 filter의 역할을 이해한 것입니다.

[Next.js 공식 문서](https://nextjs.org/docs/app/api-reference/file-conventions/page)

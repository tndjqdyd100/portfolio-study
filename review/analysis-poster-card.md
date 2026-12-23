# 포스터와 제목을 겹치지 않게 배치하기

[전체 지도](analysis-overview.md) · [원본 components/poster-card.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/components/poster-card.tsx) · `1479b62` · 25줄

WorksPage가 map으로 넘긴 작업 한 건을 카드 하나로 만듭니다. 첫 잔 카드의 slug로 만든 주소는 `/works/sample-brand-film`입니다. 현재 커밋에는 이를 받을 상세 페이지가 없습니다.

**함께 읽기**  [app/works/page.tsx](analysis-page.md) · [data/works.ts](analysis-works.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–8**

```tsx
// 해설 · Work는 데이터 규격입니다. Image는 그림을, Link는 상세 주소 이동을 맡습니다.
import { Work } from "@/types/work";
import Image from "next/image";
import Link from "next/link";

type PosterCardProps = {
  work: Work;
};

```

**L9–12**

```tsx
// 해설 · 바깥 상자가 세로 비율과 잘림을 결정합니다. 백틱으로 slug를 경로에 삽입합니다.
export default function PosterCard({ work }: PosterCardProps) {
  return (
    <div className="relative aspect-238/343 overflow-hidden rounded-sm bg-card">
      <Link href={`/works/${work.slug}`} className="block">
```

**L13–17**

```tsx
// 해설 · fill 이미지는 위치가 지정된 조상을 채웁니다. sizes는 6·4·3·2열일 때의 예상 표시 폭입니다.
        <Image
          src={work.poster.src}
          alt={work.poster.alt}
          fill
          sizes="(width >= 1024px) 17vw, (width >= 768px) 25vw, (width >= 640px) 33vw, 50vw "
```

**L18–25**

```tsx
// 해설 · object-cover는 비율을 유지하며 가장자리를 자릅니다. 제목도 같은 상자에 있어 이미지에 가려질 수 있습니다.
          className="object-cover"
        />

        <p>{work.title}</p>
      </Link>
    </div>
  );
}
```

## 개선 제안

제목을 항상 보이게 하려면 링크 전체 안에서 이미지 영역만 relative로 감싸세요. 제목까지 클릭할 수 있습니다. 아래 예시는 상세 경로를 만든 뒤 사용할 구조입니다. 그전에는 Link를 article로 바꾸고 href를 빼면 막힌 이동을 피할 수 있습니다.

```tsx
<Link href={`/works/${work.slug}`} className="block">
  <div className="relative aspect-238/343 overflow-hidden rounded-sm bg-card">
    <Image fill src={work.poster.src} alt={work.poster.alt}
      sizes="(min-width: 1024px) 17vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw"
      className="object-cover" />
  </div>
  <p className="mt-2 text-sm font-bold">{work.title}</p>
</Link>
```

## 직접 확인하기

390px와 1280px에서 긴 제목이 이미지 바깥에 표시되는지 비교하세요. 목록의 열 수를 바꾸면 sizes도 함께 조정하세요. sizes 자체는 열 수를 바꾸지 않습니다.

[Next.js 공식 문서](https://nextjs.org/docs/app/api-reference/components/image)

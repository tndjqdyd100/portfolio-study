# 작업 목록을 기다리는 동안 무엇이 보일까?

[전체 지도](analysis-overview.md) · [원본 app/works/loading.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/app/works/loading.tsx) · `1479b62` · 4줄

작업 목록이 준비되기 전 보여 줄 임시 화면입니다. Next.js가 파일 이름으로 연결하므로 WorksPage에서 직접 import할 필요가 없습니다. 헤더의 메뉴 로딩과는 범위가 다릅니다.

**함께 읽기**  [app/works/page.tsx](analysis-page.md) · [components/site-header.tsx](analysis-site-header.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–2**

```tsx
// 해설 · 첫 주석은 한 가지 상황만 설명합니다. 이 경계는 /works 하위 화면이 준비될 때까지 적용됩니다.
// 주소의 ?category= 를 읽는 동안 보여줄 화면
export default function loading() {
```

**L3–4**

```tsx
// 해설 · 주황색 큰 글자만 출력합니다. 실제 목록의 상단 여백은 이 컴포넌트에 상속되지 않습니다.
  return <span className="text-3xl text-primary">로딩 중입니다.</span>;
}
```

## 개선 제안

고정 헤더는 문서 흐름에서 빠집니다. 로딩 문구가 화면 맨 위에서 시작하면 헤더 아래에 가려질 수 있습니다. 목록과 같은 여백을 주고 상태 메시지로 표시하세요. 함수 이름도 대문자로 시작하면 다른 컴포넌트와 일관됩니다.

```tsx
export default function Loading() {
  return (
    <p role="status" className="px-4 pt-31.5 text-xl text-primary lg:px-12">
      작업을 불러오는 중입니다.
    </p>
  );
}
```

## 직접 확인하기

개발자 도구에서 네트워크 속도를 낮추고 홈에서 전체 작업으로 이동하세요. 표시된다면 문구가 로고 아래에 보여야 합니다. 캐시나 빠른 응답 때문에 짧게 보이거나 생략될 수 있으며 쿼리 전환마다 표시된다고 가정하지 마세요.

[Next.js 공식 문서](https://nextjs.org/docs/app/api-reference/file-conventions/loading)

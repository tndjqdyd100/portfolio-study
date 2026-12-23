# 포트폴리오 코드 읽기 · 작업 목록에서 시작하기

[GitHub 원본 커밋](https://github.com/tndjqdyd100/portfolio-study/tree/1479b622b4c65919fdfda63c0c02e6ba97dd2622) · `1479b62` · 요청한 11개 파일

첫 실습으로 **모션그래픽을 눌렀을 때 카드 5개가 나오는데 헤더는 왜 흐린지** 따라가 보세요. 목록은 분야 id를 비교하고 헤더는 주소 전체를 비교합니다. 두 코드가 서로 다른 방식으로 같은 선택을 해석합니다.

## 파일별 해설

| 번호 | 원본 파일과 해설 링크 | 읽을 때 살펴볼 점 |
|---|---|---|
| 01 | [app/works/loading.tsx](analysis-loading.md) | 작업 목록을 기다리는 동안 무엇이 보일까? |
| 02 | [app/works/page.tsx](analysis-page.md) | 주소 하나로 제목·탭·작업 목록 바꾸기 |
| 03 | [components/category-tabs.tsx](analysis-category-tabs.md) | 선택한 분야가 탭에 표시되는 과정 |
| 04 | [components/header-nav.tsx](analysis-header-nav.md) | 분야 페이지에서 헤더 강조가 사라지는 이유 |
| 05 | [components/mobile-menu.tsx](analysis-mobile-menu.md) | 모바일 메뉴 버튼이 열리고 닫히는 과정 |
| 06 | [components/poster-card.tsx](analysis-poster-card.md) | 포스터와 제목을 겹치지 않게 배치하기 |
| 07 | [components/site-footer.tsx](analysis-site-footer.md) | 푸터의 링크와 연락처 관리하기 |
| 08 | [components/site-header.tsx](analysis-site-header.md) | 한 메뉴 배열을 PC와 모바일에 전달하기 |
| 09 | [data/categories.ts](analysis-categories.md) | 분야 이름과 주소를 분리하는 이유 |
| 10 | [data/profile.ts](analysis-profile.md) | 프로필을 바꾸면 어디가 달라질까? |
| 11 | [data/works.ts](analysis-works.md) | 18개 작업 중 17개만 표시되는 이유 |

ZIP을 풀고 이 문서를 열면 상대 링크로 이동할 수 있습니다. 각 글의 원본 코드 앞에는 설명용 주석을 넣었고 개선 예제는 따로 분리했습니다. 긴 데이터 파일은 첫 객체와 맨 아래 함수부터 보세요.

## 한 번의 클릭을 따라가기

```mermaid
flowchart TD
  C["categories.ts"] --> H["SiteHeader"]
  C --> T["CategoryTabs"]
  H --> N["HeaderNav / MobileMenu"]
  N --> U["/works?category=motion"]
  T --> U
  U --> P["WorksPage"]
  W["works.ts · 공개 17개"] --> P
  P --> |current| T
  P --> |visible · 5개| K["PosterCard"]
```

1. **주소 만들기** — categories의 motion을 헤더와 분야 탭이 링크에 넣습니다. 모바일도 헤더에서 같은 6개 항목을 받습니다.
2. **선택 찾기** — page.tsx 8~9행의 find는 객체 하나 또는 undefined를 반환합니다. 이 객체의 label은 제목, id는 필터, 객체 자체는 탭에 쓰입니다.
3. **목록 만들기** — works.ts 720행에서 공개작만 남기고 최신순으로 정렬합니다. page.tsx 12행의 filter가 motion 5개를 남기고 40행의 map이 카드 5개를 만듭니다.
4. **강조 표시** — 탭은 current를 받지만 헤더는 URL을 다시 읽습니다. HeaderNavFallback은 메뉴만 임시로 보여 주며 loading.tsx는 작업 본문을 대신합니다.

## 수정 순서

| 우선순위 | 수정 위치 | 완료 기준 |
|---|---|---|
| 1 · 선택 표시 | [header-nav 26행](analysis-header-nav.md) | 백틱으로 변경 후 분야를 누르면 상단과 탭이 일치 |
| 2 · 이동 경로 | [카드](analysis-poster-card.md), [헤더](analysis-site-header.md), [푸터](analysis-site-footer.md) | 현재 없는 /works/[slug]와 /about을 구현하거나 준비될 때까지 링크 제외 |
| 3 · 화면 | [목록](analysis-page.md), [푸터](analysis-site-footer.md), [로딩](analysis-loading.md) | text-base와 lg:mt-12.5 적용, 고정 헤더 아래에 문구 노출 |
| 4 · 접근성 | [분야 탭](analysis-category-tabs.md), [모바일](analysis-mobile-menu.md) | 키보드로 선택 가능하고 현재 위치와 버튼 상태를 읽을 수 있음 |
| 5 · 유지보수 | [작업 데이터](analysis-works.md), [분야](analysis-categories.md) | 빈 블록 삭제, 분야 ID 오타 검출, 함수 이름 변경 시 호출부 동시 수정 |

### 쿼리가 늘어나면 어떻게 할까?

백틱 수정만으로도 기본 링크는 동작합니다. 그러나 `?category=motion&utm_source=mail`은 페이지가 모션으로 인식해도 헤더의 주소와 정확히 일치하지 않습니다. 이때는 두 곳에서 같은 선택 규칙을 사용하세요. 아래는 **중복 또는 미등록 분야는 전체로 처리**하는 현재 목록 동작을 보존한 예입니다.

```ts
// data/categories.ts에 추가. categoryHref는 헤더 글의 예시를 사용합니다.
export function resolveCategory(value: string | string[] | undefined) {
  return categories.find(item => item.id === value);
}

// app/works/page.tsx에서 기존 current 선언 교체
const current = resolveCategory(category);
```

```tsx
// components/header-nav.tsx에서 query와 currentHref 선언 교체
// resolveCategory, categoryHref를 @/data/categories에서 import
const values = searchParams.getAll("category");
const selected = resolveCategory(values.length === 1 ? values[0] : undefined);
const currentHref = pathname === "/works" && selected
  ? categoryHref(selected.id)
  : pathname;
```

이 코드는 메뉴 비교에 쓰는 값만 바꿉니다. 브라우저의 추적용 쿼리는 지우지 않습니다. 상세 페이지에서도 상위 분야를 강조할지는 상세 화면을 만들 때 결정하세요.

## 직접 검증할 주소

| 주소 | 예상 제목 | 공개 카드 수 | 확인할 내용 |
|---|---|---:|---|
| `/works` | 전체 작업 | 17 | 초안 제외 |
| `/works?category=video` | 영상 작업 | 8 | 최신 월 우선 |
| `/works?category=motion` | 모션그래픽 | 5 | 헤더 강조 |
| `/works?category=detail-page` | 상세페이지 | 4 | 목록과 숫자 일치 |
| `/works?category=3d-blender` | 3D 작업 | 0 | 빈 상태에서 돌아가기 |
| `/works?category=oops` | 전체 작업 | 17 | 없는 id와 빈 분야의 차이 |
| `/works?category=video&category=motion` | 전체 작업 | 17 | 중복 입력 처리 |

**다음 실습** — 먼저 한 카드에 제목이 보이도록 수정한 뒤 상세 경로를 만드세요. [공개 작업 조회 예제](analysis-works.md)로 slug를 찾아 결과가 없으면 notFound()를 호출합니다. 실제 공개작, sample-draft, 존재하지 않는 주소 세 가지로 확인하면 됩니다.

## 검토 범위

원본 ZIP의 세 폴더만 문서화했습니다. 타입·레이아웃·색상 정의와 경로 존재 여부는 연결 관계 확인에만 사용했습니다. 패키지 기본 파일과 public/works의 샘플은 분석에서 제외했습니다. 수치는 소스 데이터에서 집계한 예상값이며 실제 브라우저 렌더링이나 빌드 테스트는 수행하지 않았습니다. 각 개선 예제는 해당 위치에 적용하는 부분 코드입니다.

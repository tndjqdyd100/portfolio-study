# 18개 작업 중 17개만 표시되는 이유

[전체 지도](analysis-overview.md) · [원본 data/works.ts](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/data/works.ts) · `1479b62` · 724줄

먼저 [원본 718행](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/data/works.ts#L718)을 보고 첫 객체로 돌아오세요. 18개 중 sample-draft만 비공개입니다. 영상 8개, 모션그래픽 5개, 상세페이지 4개입니다. 18개 slug는 중복이 없습니다. 아래 경로는 코드에 든 문자열이며 미디어 파일 자체는 검사하지 않았습니다.

**함께 읽기**  [app/works/page.tsx](analysis-page.md) · [components/poster-card.tsx](analysis-poster-card.md) · [data/categories.ts](analysis-categories.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–3**

```ts
// 해설 · Work[]는 각 항목의 필드 모양을 검사합니다. 배열 자체도 export하므로 직접 가져오면 초안까지 포함됩니다.
import { Work } from "@/types/work";

export const works: Work[] = [
```

**L4–9**

```ts
// 해설 · 첫 작업을 따라가 봅시다. slug는 카드 경로와 key, title은 제목, category는 분야 필터에 사용됩니다.
  {
    slug: "sample-brand-film",
    title: "첫 잔 — 동네 카페 브랜드 필름",
    category: "video",
    kind: "브랜드 필름",
    summary: "원두를 고르는 손부터 첫 잔까지, 60초 브랜드 영상",
```

**L10–18**

```ts
// 해설 · poster는 목록 카드에 쓰입니다. backdrop과 previewSrc는 준비된 값이며 현재 PosterCard는 읽지 않습니다.
    poster: {
      src: "/works/sample-brand-film/poster.jpg",
      alt: "유리잔에 우유를 붓는 장면",
    },
    backdrop: {
      src: "/works/sample-brand-film/backdrop.jpg",
      alt: "에스프레소 머신 옆에서 라테를 만드는 장면",
    },
    previewSrc: "/works/sample-brand-film/preview.mp4",
```

**L19–25**

```ts
// 해설 · period는 정렬 기준입니다. 역할과 도구는 여러 값을 보존하는 배열입니다. description의 줄바꿈은 문자열 안에 저장됩니다.
    duration: "1:00",
    period: "2026.12",
    role: ["기획", "컷 편집", "색 보정", "자막"],
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "수업 과제",
    description:
      "기획 의도: 손님이 처음 가게 문을 열 때의 설렘을 60초에 담고 싶었어요.\n\n과정: 촬영 소스를 장면별로 나누고, 원두 → 추출 → 우유 → 첫 잔 순서로 흐름을 짰어요. 첫 제목과 끝 카드는 천천히 나타나고 사라지게 했어요.\n\n결과: 수업 발표에서 '끝까지 보게 되는 흐름'이라는 평을 받았어요.",
```

**L26–32**

```ts
// 해설 · media 안의 type을 보면 파일과 이미지를 구분할 수 있습니다. 파일에는 재생 주소와 썸네일이 있습니다.
    media: [
      {
        type: "file",
        src: "/works/sample-brand-film/film.mp4",
        poster: "/works/sample-brand-film/backdrop.jpg",
        title: "첫 잔 — 동네 카페 브랜드 필름",
      },
```

**L33–61**

```ts
// 해설 · 스틸 이미지는 크기와 대체 문구를 포함합니다. 배열 순서를 유지하면 촬영 순서대로 장면을 보여 줄 수 있습니다.
      {
        type: "image",
        src: "/works/sample-brand-film/still-1.jpg",
        alt: "원두를 그라인더에 붓는 장면",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-brand-film/still-2.jpg",
        alt: "포터필터에 커피 가루를 담는 장면",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-brand-film/still-3.jpg",
        alt: "핸드드립 커피를 내리는 장면",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-brand-film/still-4.jpg",
        alt: "완성된 라테 장면",
        width: 1280,
        height: 720,
      },
    ],
```

**L62–65**

```ts
// 해설 · 대표작과 신규 배지는 공개 여부와 별개입니다. 현재 목록 필터가 보는 값은 published뿐입니다.
    featured: true,
    isNew: true,
    published: true,
  },
```

**L66–95**

```ts
// 해설 · sample-logo-motion · 2026.11 · motion · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-logo-motion",
    title: "첫 잔 로고 애니메이션",
    category: "motion",
    kind: "로고 모션",
    summary: "잔 테두리가 그려지고 이름이 튕겨 오르는 3초 로고 모션",
    poster: { src: "/works/sample-logo-motion/poster.jpg", alt: "첫 잔 로고" },
    backdrop: {
      src: "/works/sample-logo-motion/backdrop.jpg",
      alt: "크림색 바탕의 첫 잔 로고",
    },
    previewSrc: "/works/sample-logo-motion/preview.mp4",
    duration: "0:03",
    period: "2026.11",
    role: ["모션 디자인"],
    tools: ["After Effects", "Illustrator"],
    client: "개인 작업",
    description:
      "기획 의도: 짧고 기억에 남는 등장.\n\n과정: 잔 테두리를 먼저 그리고, 커피가 차오른 뒤 김이 올라가는 순서로 나눴어요. 글자는 한 자씩 살짝 튕기게 속도 곡선을 조절했어요.\n\n결과: 1920×1080, 3초.",
    media: [
      {
        type: "file",
        src: "/works/sample-logo-motion/film.mp4",
        poster: "/works/sample-logo-motion/backdrop.jpg",
        title: "첫 잔 로고 애니메이션",
      },
    ],
    featured: true,
    published: true,
  },
```

**L96–141**

```ts
// 해설 · sample-tea-detail-page · 2026.10 · detail-page · 공개 목록에 포함됩니다. 미디어 구성은 image 3개입니다.
  {
    slug: "sample-tea-detail-page",
    title: "들숨 블렌딩 티 상세페이지",
    category: "detail-page",
    summary: "향을 글과 사진으로 전하는 쇼핑몰 상세페이지",
    poster: {
      src: "/works/sample-tea-detail-page/poster.jpg",
      alt: "들숨 상세페이지 첫 화면",
    },
    backdrop: {
      src: "/works/sample-tea-detail-page/backdrop.jpg",
      alt: "풀잎 사이에 놓인 찻잔",
    },
    previewSrc: "/works/sample-tea-detail-page/preview.mp4",
    period: "2026.10",
    role: ["기획", "디자인", "카피"],
    tools: ["Photoshop", "Figma"],
    client: "수업 과제",
    description:
      "기획 의도: 마실 수 없는 화면에서 향이 떠오르게.\n\n과정: 고객이 묻는 질문(무슨 향인지, 무엇이 들었는지, 어떻게 우리는지)을 먼저 정하고, 그 순서대로 흐름을 짰어요.\n\n결과: 860px 폭, 세 장으로 나눈 상세페이지.",
    media: [
      {
        type: "image",
        src: "/works/sample-tea-detail-page/detail-1.jpg",
        alt: "상세페이지 1부: 대표 사진, 제품 이름 들숨, 브랜드 이야기",
        width: 860,
        height: 2400,
      },
      {
        type: "image",
        src: "/works/sample-tea-detail-page/detail-2.jpg",
        alt: "상세페이지 2부: 향의 세 층(장미·레몬그라스·녹차)과 원료 사진",
        width: 860,
        height: 2400,
      },
      {
        type: "image",
        src: "/works/sample-tea-detail-page/detail-3.jpg",
        alt: "상세페이지 3부: 우리는 법 세 단계와 제품 정보 표",
        width: 860,
        height: 1560,
      },
    ],
    featured: true,
    published: true,
  },
```

**L142–175**

```ts
// 해설 · sample-short-form · 2026.09 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-short-form",
    title: "골목 여행 쇼츠",
    category: "video",
    kind: "쇼츠",
    summary: "세로 28초, 첫 3초에 시선을 잡는 여행 쇼츠",
    poster: {
      src: "/works/sample-short-form/poster.jpg",
      alt: "유럽 골목을 걷는 사람과 자막",
    },
    backdrop: {
      src: "/works/sample-short-form/backdrop.jpg",
      alt: "해 질 녘 다리 위의 여행자",
    },
    previewSrc: "/works/sample-short-form/preview.mp4",
    duration: "0:28",
    period: "2026.09",
    role: ["컷 편집", "자막"],
    tools: ["Premiere Pro"],
    client: "개인 작업",
    description:
      "기획 의도: 넘기기 전에 멈추게 하는 첫 3초.\n\n과정: 가장 분위기 있는 골목 장면을 맨 앞에 두고, 장면이 바뀔 때마다 짧은 자막을 바꿔 달았어요.\n\n결과: 세로 9:16, 28초 쇼츠.",
    media: [
      {
        type: "file",
        src: "/works/sample-short-form/film.mp4",
        poster: "/works/sample-short-form/poster.jpg",
        title: "골목 여행 쇼츠",
        vertical: true,
      },
    ],
    isNew: true,
    published: true,
  },
```

**L176–207**

```ts
// 해설 · sample-title-motion · 2026.08 · motion · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-title-motion",
    title: "걷는 하루 — 유튜브 오프닝 타이틀",
    category: "motion",
    kind: "오프닝 타이틀",
    summary: "글자가 한 자씩 튀어 오르는 5초 채널 오프닝",
    poster: {
      src: "/works/sample-title-motion/poster.jpg",
      alt: "노란 바탕의 걷는 하루 타이틀",
    },
    backdrop: {
      src: "/works/sample-title-motion/backdrop.jpg",
      alt: "노란 바탕의 걷는 하루 타이틀",
    },
    previewSrc: "/works/sample-title-motion/preview.mp4",
    duration: "0:05",
    period: "2026.08",
    role: ["모션 디자인"],
    tools: ["After Effects"],
    client: "개인 작업",
    description:
      "기획 의도: 채널 이름을 매번 기분 좋게.\n\n과정: 색 막대가 화면을 쓸고 지나간 뒤 글자가 한 자씩 튀어 오르고, 밑줄과 소개 문구가 차례로 나오게 했어요.\n\n결과: 1920×1080, 5초 오프닝.",
    media: [
      {
        type: "file",
        src: "/works/sample-title-motion/film.mp4",
        poster: "/works/sample-title-motion/backdrop.jpg",
        title: "걷는 하루 오프닝 타이틀",
      },
    ],
    published: true,
  },
```

**L208–269**

```ts
// 해설 · sample-bakery-doc · 2026.12 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개, image 4개입니다.
  {
    slug: "sample-bakery-doc",
    title: "오븐 앞 — 동네 빵집 짧은 다큐",
    category: "video",
    kind: "다큐",
    summary: "새벽 4시 반죽부터 문 열기까지, 34초 빵집 이야기",
    poster: {
      src: "/works/sample-bakery-doc/poster.jpg",
      alt: "갓 구운 식빵을 든 제빵사",
    },
    backdrop: {
      src: "/works/sample-bakery-doc/backdrop.jpg",
      alt: "오븐 속에서 부풀어 오르는 바게트",
    },
    previewSrc: "/works/sample-bakery-doc/preview.mp4",
    duration: "0:34",
    period: "2026.12",
    role: ["구성", "컷 편집", "색 보정", "자막"],
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "동네 가게 협업",
    description:
      "기획 의도: 아침마다 지나치던 빵집의 보이지 않던 새벽을 보여 주고 싶었어요.\n\n과정: 반죽 → 굽기 → 진열 → 사람 순서로 시간이 흐르게 놓고, 장면 사이를 천천히 겹쳐 넘겼어요. 오븐 불빛에 맞춰 색을 따뜻하게 맞췄어요.\n\n결과: 가게 인스타그램에 올라가 손님들이 '새벽에 이렇게 만드는 줄 몰랐다'는 댓글을 남겼어요.",
    media: [
      {
        type: "file",
        src: "/works/sample-bakery-doc/film.mp4",
        poster: "/works/sample-bakery-doc/backdrop.jpg",
        title: "오븐 앞 — 동네 빵집 짧은 다큐",
      },
      {
        type: "image",
        src: "/works/sample-bakery-doc/still-1.jpg",
        alt: "반죽을 다루는 제빵사들",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-bakery-doc/still-2.jpg",
        alt: "오븐 속 바게트",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-bakery-doc/still-3.jpg",
        alt: "갓 나온 시나몬 롤",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-bakery-doc/still-4.jpg",
        alt: "식빵을 든 제빵사",
        width: 1280,
        height: 720,
      },
    ],
    featured: true,
    isNew: true,
    published: true,
  },
```

**L270–329**

```ts
// 해설 · sample-sea-vlog · 2026.11 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개, image 4개입니다.
  {
    slug: "sample-sea-vlog",
    title: "바다 마을 이틀 — 여행 브이로그",
    category: "video",
    kind: "브이로그",
    summary: "도착부터 해 질 녘까지, 이틀을 28초로 줄인 브이로그",
    poster: {
      src: "/works/sample-sea-vlog/poster.jpg",
      alt: "아침 바닷가를 걷는 사람들",
    },
    backdrop: {
      src: "/works/sample-sea-vlog/backdrop.jpg",
      alt: "야자수 너머 푸른 바다",
    },
    previewSrc: "/works/sample-sea-vlog/preview.mp4",
    duration: "0:28",
    period: "2026.11",
    role: ["컷 편집", "자막", "색 보정"],
    tools: ["Premiere Pro"],
    client: "개인 작업",
    description:
      "기획 의도: 긴 여행 영상을 처음 3초 안에 '어디로 떠났는지' 알 수 있게.\n\n과정: 가장 넓은 바다 장면으로 시작해 제목을 얹고, DAY 1·DAY 2 자막으로 날짜를 나눴어요.\n\n결과: 가로 16:9, 28초. 긴 편의 예고편으로 쓰기 좋은 길이로 맞췄어요.",
    media: [
      {
        type: "file",
        src: "/works/sample-sea-vlog/film.mp4",
        poster: "/works/sample-sea-vlog/backdrop.jpg",
        title: "바다 마을 이틀",
      },
      {
        type: "image",
        src: "/works/sample-sea-vlog/still-1.jpg",
        alt: "야자수와 바다",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-sea-vlog/still-2.jpg",
        alt: "바다를 바라보는 사람",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-sea-vlog/still-3.jpg",
        alt: "아침 바닷가",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-sea-vlog/still-4.jpg",
        alt: "위에서 본 해변의 파라솔",
        width: 1280,
        height: 720,
      },
    ],
    published: true,
  },
```

**L330–389**

```ts
// 해설 · sample-run-promo · 2026.10 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개, image 4개입니다.
  {
    slug: "sample-run-promo",
    title: "새벽런 크루 — 모집 영상",
    category: "video",
    kind: "홍보 영상",
    summary: "처음 달리는 사람도 오고 싶게 만드는 22초 모집 영상",
    poster: {
      src: "/works/sample-run-promo/poster.jpg",
      alt: "함께 달리는 사람들",
    },
    backdrop: {
      src: "/works/sample-run-promo/backdrop.jpg",
      alt: "나무 데크 위를 달리는 크루",
    },
    previewSrc: "/works/sample-run-promo/preview.mp4",
    duration: "0:22",
    period: "2026.10",
    role: ["기획", "컷 편집", "자막"],
    tools: ["Premiere Pro", "After Effects"],
    client: "동아리 의뢰",
    description:
      "기획 의도: '잘 달리는 사람들 모임'이 아니라 '같이 시작하는 모임'으로 보이게.\n\n과정: 빠른 장면보다 웃으며 달리는 장면을 골랐고, 자막은 걱정을 덜어 주는 말로 썼어요.\n\n결과: 모집 글에 영상을 붙인 주에 신청이 평소보다 늘었다는 이야기를 들었어요.",
    media: [
      {
        type: "file",
        src: "/works/sample-run-promo/film.mp4",
        poster: "/works/sample-run-promo/backdrop.jpg",
        title: "새벽런 크루 모집 영상",
      },
      {
        type: "image",
        src: "/works/sample-run-promo/still-1.jpg",
        alt: "새벽 도로",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-run-promo/still-2.jpg",
        alt: "트랙을 달리는 두 사람",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-run-promo/still-3.jpg",
        alt: "데크를 달리는 크루",
        width: 1280,
        height: 720,
      },
      {
        type: "image",
        src: "/works/sample-run-promo/still-4.jpg",
        alt: "달리는 발",
        width: 1280,
        height: 720,
      },
    ],
    published: true,
  },
```

**L390–423**

```ts
// 해설 · sample-cook-shorts · 2026.12 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-cook-shorts",
    title: "5분 두부 반찬 — 요리 쇼츠",
    category: "video",
    kind: "쇼츠",
    summary: "저장 버튼을 누르게 만드는 세로 28초 레시피",
    poster: {
      src: "/works/sample-cook-shorts/poster.jpg",
      alt: "도마 위에서 두부를 써는 손",
    },
    backdrop: {
      src: "/works/sample-cook-shorts/backdrop.jpg",
      alt: "부엌에서 요리하는 장면",
    },
    previewSrc: "/works/sample-cook-shorts/preview.mp4",
    duration: "0:28",
    period: "2026.12",
    role: ["컷 편집", "자막"],
    tools: ["CapCut", "Premiere Pro"],
    client: "개인 작업",
    description:
      "기획 의도: 따라 하기 쉬워 보여야 저장한다.\n\n과정: 한 단계에 한 장면, 자막은 한 줄로 끊었어요. 마지막 장면에 '저장해 두세요'를 넣었어요.\n\n결과: 세로 9:16, 28초.",
    media: [
      {
        type: "file",
        src: "/works/sample-cook-shorts/film.mp4",
        poster: "/works/sample-cook-shorts/poster.jpg",
        title: "5분 두부 반찬",
        vertical: true,
      },
    ],
    isNew: true,
    published: true,
  },
```

**L424–456**

```ts
// 해설 · sample-dog-shorts · 2026.11 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-dog-shorts",
    title: "보리의 하루 — 반려견 쇼츠",
    category: "video",
    kind: "쇼츠",
    summary: "강아지 목소리로 쓴 자막, 세로 27초 일상 쇼츠",
    poster: {
      src: "/works/sample-dog-shorts/poster.jpg",
      alt: "카메라를 바라보는 갈색 강아지",
    },
    backdrop: {
      src: "/works/sample-dog-shorts/backdrop.jpg",
      alt: "잔디에서 노는 강아지들",
    },
    previewSrc: "/works/sample-dog-shorts/preview.mp4",
    duration: "0:27",
    period: "2026.11",
    role: ["컷 편집", "자막"],
    tools: ["CapCut"],
    client: "개인 작업",
    description:
      "기획 의도: 강아지가 직접 말하는 것처럼.\n\n과정: 아침 → 산책 → 친구 → 낮잠, 하루 순서로 장면을 놓고 자막을 1인칭으로 썼어요.\n\n결과: 세로 9:16, 27초.",
    media: [
      {
        type: "file",
        src: "/works/sample-dog-shorts/film.mp4",
        poster: "/works/sample-dog-shorts/poster.jpg",
        title: "보리의 하루",
        vertical: true,
      },
    ],
    published: true,
  },
```

**L457–489**

```ts
// 해설 · sample-gym-shorts · 2026.10 · video · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-gym-shorts",
    title: "10분 홈트 루틴 — 운동 쇼츠",
    category: "video",
    kind: "쇼츠",
    summary: "동작 이름과 횟수만 크게, 세로 23초 운동 쇼츠",
    poster: {
      src: "/works/sample-gym-shorts/poster.jpg",
      alt: "준비 운동을 하는 사람",
    },
    backdrop: {
      src: "/works/sample-gym-shorts/backdrop.jpg",
      alt: "집에서 운동하는 장면",
    },
    previewSrc: "/works/sample-gym-shorts/preview.mp4",
    duration: "0:23",
    period: "2026.10",
    role: ["컷 편집", "자막"],
    tools: ["Premiere Pro"],
    client: "개인 작업",
    description:
      "기획 의도: 운동하면서 흘끗 봐도 알 수 있게.\n\n과정: 동작마다 한 장면, 자막은 동작 이름과 횟수만 남겼어요.\n\n결과: 세로 9:16, 23초.",
    media: [
      {
        type: "file",
        src: "/works/sample-gym-shorts/film.mp4",
        poster: "/works/sample-gym-shorts/poster.jpg",
        title: "10분 홈트 루틴",
        vertical: true,
      },
    ],
    published: true,
  },
```

**L490–522**

```ts
// 해설 · sample-lower-third · 2026.12 · motion · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-lower-third",
    title: "인터뷰 이름 자막 — 로우서드",
    category: "motion",
    kind: "자막 모션",
    summary: "인터뷰 화면 아래에 이름과 소개가 밀려 나오는 4초 자막",
    poster: {
      src: "/works/sample-lower-third/poster.jpg",
      alt: "제빵사 인터뷰 화면과 이름 자막",
    },
    backdrop: {
      src: "/works/sample-lower-third/backdrop.jpg",
      alt: "제빵사 인터뷰 화면과 이름 자막",
    },
    previewSrc: "/works/sample-lower-third/preview.mp4",
    duration: "0:04",
    period: "2026.12",
    role: ["모션 디자인"],
    tools: ["After Effects"],
    client: "'오븐 앞' 다큐와 함께",
    description:
      "기획 의도: 얼굴을 가리지 않고, 이름이 먼저 읽히게.\n\n과정: 노란 선 → 이름 → 소개 순서로 0.25초씩 늦게 나오게 했고, 나갈 때는 한 번에 빠지게 했어요.\n\n결과: 1920×1080, 4초. 다큐 영상에 그대로 얹어 썼어요.",
    media: [
      {
        type: "file",
        src: "/works/sample-lower-third/film.mp4",
        poster: "/works/sample-lower-third/backdrop.jpg",
        title: "인터뷰 이름 자막",
      },
    ],
    isNew: true,
    published: true,
  },
```

**L523–554**

```ts
// 해설 · sample-count-up · 2026.11 · motion · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-count-up",
    title: "새벽런 1년 기록 — 숫자 인포그래픽",
    category: "motion",
    kind: "인포그래픽",
    summary: "숫자가 세어 올라가며 1년을 보여 주는 6초 인포그래픽",
    poster: {
      src: "/works/sample-count-up/poster.jpg",
      alt: "1,248km, 52회, 86명 숫자 화면",
    },
    backdrop: {
      src: "/works/sample-count-up/backdrop.jpg",
      alt: "1,248km, 52회, 86명 숫자 화면",
    },
    previewSrc: "/works/sample-count-up/preview.mp4",
    duration: "0:06",
    period: "2026.11",
    role: ["모션 디자인", "정보 정리"],
    tools: ["After Effects"],
    client: "동아리 의뢰",
    description:
      "기획 의도: 1년 기록을 표가 아니라 '쌓이는 느낌'으로.\n\n과정: 숫자 세 개를 0.6초 간격으로 차례로 세어 올리고, 아래 막대가 같이 차오르게 했어요.\n\n결과: 1920×1080, 6초. 연말 모임 영상에 썼어요.",
    media: [
      {
        type: "file",
        src: "/works/sample-count-up/film.mp4",
        poster: "/works/sample-count-up/backdrop.jpg",
        title: "새벽런 1년 기록",
      },
    ],
    published: true,
  },
```

**L555–586**

```ts
// 해설 · sample-end-card · 2026.09 · motion · 공개 목록에 포함됩니다. 미디어 구성은 file 1개입니다.
  {
    slug: "sample-end-card",
    title: "걷는 하루 — 유튜브 엔딩 카드",
    category: "motion",
    kind: "엔딩 카드",
    summary: "다음 영상과 구독 단추가 튀어 오르는 5초 엔딩",
    poster: {
      src: "/works/sample-end-card/poster.jpg",
      alt: "다음 영상 두 개와 구독 단추가 있는 엔딩 화면",
    },
    backdrop: {
      src: "/works/sample-end-card/backdrop.jpg",
      alt: "다음 영상 두 개와 구독 단추가 있는 엔딩 화면",
    },
    previewSrc: "/works/sample-end-card/preview.mp4",
    duration: "0:05",
    period: "2026.09",
    role: ["모션 디자인"],
    tools: ["After Effects"],
    client: "개인 작업",
    description:
      "기획 의도: 영상이 끝나도 채널 안에 머물게.\n\n과정: 유튜브 엔딩 화면 자리에 맞춰 영상 칸 두 개를 두고, 구독 단추는 마지막에 튀어 오르게 했어요.\n\n결과: 1920×1080, 5초. '걷는 하루' 오프닝과 짝으로 만들었어요.",
    media: [
      {
        type: "file",
        src: "/works/sample-end-card/film.mp4",
        poster: "/works/sample-end-card/backdrop.jpg",
        title: "걷는 하루 엔딩 카드",
      },
    ],
    published: true,
  },
```

**L587–625**

```ts
// 해설 · sample-candle-detail-page · 2026.12 · detail-page · 공개 목록에 포함됩니다. 미디어 구성은 image 2개입니다.
  {
    slug: "sample-candle-detail-page",
    title: "숨결 캔들 상세페이지",
    category: "detail-page",
    summary: "잠들기 전 한 시간을 파는 캔들 상세페이지",
    poster: {
      src: "/works/sample-candle-detail-page/poster.jpg",
      alt: "숨결 캔들 상세페이지 첫 화면",
    },
    backdrop: {
      src: "/works/sample-candle-detail-page/backdrop.jpg",
      alt: "나무 받침 위의 캔들 세 개",
    },
    previewSrc: "/works/sample-candle-detail-page/preview.mp4",
    period: "2026.12",
    role: ["기획", "디자인", "카피"],
    tools: ["Photoshop", "Figma"],
    client: "수업 과제",
    description:
      "기획 의도: 향은 보이지 않으니, 켜는 시간과 분위기를 판다.\n\n과정: '언제 켜나 → 왜 오래 타나 → 처음 켤 때' 순서로 질문을 놓고 답하는 흐름을 짰어요.\n\n결과: 860px 폭, 두 장으로 나눈 상세페이지.",
    media: [
      {
        type: "image",
        src: "/works/sample-candle-detail-page/detail-1.jpg",
        alt: "상세페이지 1부: 대표 사진, 숨결 캔들, 브랜드 이야기",
        width: 860,
        height: 2500,
      },
      {
        type: "image",
        src: "/works/sample-candle-detail-page/detail-2.jpg",
        alt: "상세페이지 2부: 세 가지 특징, 처음 켤 때, 제품 정보",
        width: 860,
        height: 2600,
      },
    ],
    isNew: true,
    published: true,
  },
```

**L626–663**

```ts
// 해설 · sample-bean-detail-page · 2026.11 · detail-page · 공개 목록에 포함됩니다. 미디어 구성은 image 2개입니다.
  {
    slug: "sample-bean-detail-page",
    title: "아침 원두 상세페이지",
    category: "detail-page",
    summary: "'매주 볶는다'를 가장 먼저 보여 주는 원두 상세페이지",
    poster: {
      src: "/works/sample-bean-detail-page/poster.jpg",
      alt: "아침 원두 상세페이지 첫 화면",
    },
    backdrop: {
      src: "/works/sample-bean-detail-page/backdrop.jpg",
      alt: "커피잔 옆에 쏟아진 원두",
    },
    previewSrc: "/works/sample-bean-detail-page/preview.mp4",
    period: "2026.11",
    role: ["기획", "디자인", "카피"],
    tools: ["Photoshop", "Figma"],
    client: "수업 과제",
    description:
      "기획 의도: 원두는 신선함이 가장 큰 차이라서, 그걸 첫 줄에.\n\n과정: 맛을 산미·바디·여운 세 가지로 나누고, 핸드드립 기준 숫자(20g·300ml·2분 30초)를 크게 보여 줬어요.\n\n결과: 860px 폭, 두 장으로 나눈 상세페이지.",
    media: [
      {
        type: "image",
        src: "/works/sample-bean-detail-page/detail-1.jpg",
        alt: "상세페이지 1부: 대표 사진, 아침 원두, 브랜드 이야기",
        width: 860,
        height: 2500,
      },
      {
        type: "image",
        src: "/works/sample-bean-detail-page/detail-2.jpg",
        alt: "상세페이지 2부: 맛의 세 가지, 핸드드립 방법, 제품 정보",
        width: 860,
        height: 2600,
      },
    ],
    published: true,
  },
```

**L664–701**

```ts
// 해설 · sample-mug-detail-page · 2026.10 · detail-page · 공개 목록에 포함됩니다. 미디어 구성은 image 2개입니다.
  {
    slug: "sample-mug-detail-page",
    title: "흙손 머그 상세페이지",
    category: "detail-page",
    summary: "손으로 빚은 차이를 장점으로 바꾼 도자기 상세페이지",
    poster: {
      src: "/works/sample-mug-detail-page/poster.jpg",
      alt: "흙손 머그 상세페이지 첫 화면",
    },
    backdrop: {
      src: "/works/sample-mug-detail-page/backdrop.jpg",
      alt: "선반 위의 손으로 빚은 머그들",
    },
    previewSrc: "/works/sample-mug-detail-page/preview.mp4",
    period: "2026.10",
    role: ["기획", "디자인", "카피"],
    tools: ["Photoshop", "Figma"],
    client: "공방 협업",
    description:
      "기획 의도: '모양이 조금씩 다르다'를 불만이 아니라 이유로.\n\n과정: 사진을 위에 크게, 글은 아래에 두는 차분한 배치로 다른 상세페이지와 결을 다르게 했어요.\n\n결과: 860px 폭, 두 장으로 나눈 상세페이지.",
    media: [
      {
        type: "image",
        src: "/works/sample-mug-detail-page/detail-1.jpg",
        alt: "상세페이지 1부: 대표 사진, 흙손 머그, 브랜드 이야기",
        width: 860,
        height: 2500,
      },
      {
        type: "image",
        src: "/works/sample-mug-detail-page/detail-2.jpg",
        alt: "상세페이지 2부: 손에 맞춘 세 가지, 관리 방법, 제품 정보",
        width: 860,
        height: 2600,
      },
    ],
    published: true,
  },
```

**L702–715**

```ts
// 해설 · sample-draft · 2027.01 · video · 날짜가 가장 새로워도 공개 필터에서 빠집니다. 빈 media 배열도 처리해야 합니다.
  {
    slug: "sample-draft",
    title: "준비 중인 작업 (예시)",
    category: "video",
    summary: "published: false 라서 어디에도 보이지 않아요",
    poster: { src: "/works/sample-brand-film/poster.jpg", alt: "" },
    backdrop: { src: "/works/sample-brand-film/backdrop.jpg", alt: "" },
    period: "2027.01",
    role: [],
    tools: [],
    description: "",
    media: [],
    published: false,
  },
```

**L716–719**

```ts
// 해설 · 배열을 닫고 공개 목록을 반환하는 함수를 선언합니다. 호출할 때마다 다시 계산합니다.
];

export function getPublishedworks() {
  return works
```

**L720–721**

```ts
// 해설 · filter가 새 배열을 만들므로 sort는 원래 works의 순서를 바꾸지 않습니다. b를 먼저 비교해 최신순입니다.
    .filter((work) => work.published)
    .sort((a, b) => b.period.localeCompare(a.period));
```

**L722–724**

```ts
// 해설 · return이 끝난 뒤 남은 빈 블록입니다. 삭제해도 반환값은 같습니다.
  {
  }
}
```

## 개선 제안

함수 이름을 getPublishedWorks로 통일할 때 page.tsx의 import와 호출도 함께 변경하세요. period는 YYYY.MM처럼 자릿수가 고정되어야 문자열 정렬이 맞습니다. 다음은 상세 화면까지 같은 공개 규칙을 쓰는 예입니다. 미공개 데이터도 공개 Git 저장소에 있으면 원문을 읽을 수 있으므로 실제 기밀 자료는 넣지 마세요.

```ts
export function getPublishedWorks() {
  return works.filter(work => work.published)
    .sort((a, b) => b.period.localeCompare(a.period));
}

export function getPublishedWork(slug: string) {
  return works.find(work => work.published && work.slug === slug);
}
```

## 직접 확인하기

임시 사본에서 sample-draft의 published를 true로 바꾸면 전체 18개, 영상 9개가 되며 2027.01이 맨 앞입니다. 다시 false로 돌리면 getPublishedWork("sample-draft")는 undefined여야 합니다.

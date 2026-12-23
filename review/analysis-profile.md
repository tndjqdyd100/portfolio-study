# 프로필을 바꾸면 어디가 달라질까?

[전체 지도](analysis-overview.md) · [원본 data/profile.ts](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/data/profile.ts) · `1479b62` · 13줄

헤더는 siteName, 푸터는 name·email·social·resume을 읽습니다. 이름 두 개를 따로 둔 덕분에 로고와 저작권 표기를 독립적으로 편집할 수 있습니다.

**함께 읽기**  [components/site-footer.tsx](analysis-site-footer.md) · [components/site-header.tsx](analysis-site-header.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–5**

```ts
// 해설 · 이메일은 이미 존재합니다. 첫 주석에서 미완료 표시를 갱신하세요. email에는 주소만 넣습니다.
// 사이트에 쓰는 내 정보, 나중에 이메일, 소개글 추가 예정
export const profile = {
  name: "뜨아악",
  siteName: "dduaaaak",
  email: "tndjqdyd100@gmail.com",
```

**L6–11**

```ts
// 해설 · 순서가 푸터의 링크 순서입니다. 현재 네 주소는 개인 계정이 아닌 서비스 첫 화면을 가리킵니다.
  social: [
    { label: "인스타그램", href: "https://www.instagram.com/" },
    { label: "유튜브", href: "https://www.youtube.com/" },
    { label: "링크드인", href: "https://www.linkedin.com/" },
    { label: "깃허브", href: "https://www.github.com/" },
  ],
```

**L12–13**

```ts
// 해설 · 루트 기준 /resume.pdf는 public/resume.pdf에 대응합니다.
  resume: "/resume.pdf",
};
```

## 개선 제안

공개할 계정만 남기고 준비 중인 링크는 숨기세요. 데이터 모양을 유지하며 표시 여부를 추가하려면 social 각 항목에 ready를 넣고 푸터에서 아래처럼 선택합니다. 계정 주소를 입력한 뒤 해당 항목만 true로 바꾸세요.

```ts
// profile.social의 원소 예시
const example = { label: "깃허브", href: "https://www.github.com/", ready: false };

// 모든 원소에 ready를 추가한 뒤 site-footer.tsx에서 사용
const visibleSocial = profile.social.filter(item => item.ready);
```

## 직접 확인하기

푸터의 profile.social.map을 visibleSocial.map으로 교체하세요. 전부 false이면 소셜 링크만 사라지고 이메일과 이력서는 남아야 합니다. 사이트에 적은 이메일은 방문자가 볼 수 있습니다.

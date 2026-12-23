# 푸터의 링크와 연락처 관리하기

[전체 지도](analysis-overview.md) · [원본 components/site-footer.tsx](https://github.com/tndjqdyd100/portfolio-study/blob/1479b622b4c65919fdfda63c0c02e6ba97dd2622/components/site-footer.tsx) · `1479b62` · 53줄

루트 레이아웃의 main 뒤에 놓입니다. 내부 경로는 Next.js Link, 이력서와 이메일, 소셜 계정은 a로 연결합니다.

**함께 읽기**  [data/profile.ts](analysis-profile.md) · [components/site-header.tsx](analysis-site-header.md)

## 원본에 주석 달기

각 코드 블록의 첫 줄은 해설입니다. 줄 번호는 원본 기준입니다.

**L1–5**

```tsx
// 해설 · 이름과 연락처는 profile에서 읽어 옵니다.
import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
```

**L6–10**

```tsx
// 해설 · flex-wrap으로 좁은 화면에서 줄바꿈합니다. lg:mt와 12.5가 공백으로 나뉘어 의도한 여백이 적용되지 않습니다.
    <footer className="mt-10 border-t border-accent px-4 py-10 lg:mt 12.5 lg:px-12">
      <ul
        className="flex flex-wrap gap-x-6 gap-y-2 text-base leading-tight text-muted-foreground
      lg:text-lg"
      >
```

**L11–20**

```tsx
// 해설 · 전체 작업과 소개는 고정 링크입니다. 소개 페이지 파일은 아직 없습니다.
        <li>
          <Link href="/works" className="hover:text-foreground">
            전체 작업
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-foreground">
            소개
          </Link>
        </li>
```

**L21–34**

```tsx
// 해설 · 이력서는 새 탭에서 열고 메일은 mailto 링크로 기본 메일 앱을 호출합니다.
        <li>
          <a
            href={profile.resume}
            className="font-bold hover:text-foreground"
            target="_blank"
          >
            이력서
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} className="hover:text-foreground">
            이메일
          </a>
        </li>
```

**L35–46**

```tsx
// 해설 · 소셜 배열의 각 주소가 key입니다. 같은 주소를 두 번 쓰면 key가 겹칩니다.
        {profile.social.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              className="hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
```

**L47–53**

```tsx
// 해설 · 이름만 변수입니다. 연도와 출처 문구는 직접 작성한 고정 텍스트입니다.
      <p className="mt-6 text-sm leading-tight text-muted-foreground">
        © 2026 {profile.name} · 미리보기용 예시 사이트 · 영상 Pexels · 사진
        Unsplash · 음악·효과음 Pixabay
      </p>
    </footer>
  );
}
```

## 개선 제안

6행에서 큰 화면의 위 여백을 바꾸려면 하나의 클래스로 연결하세요. 새 탭 링크에는 새 창 안내를 더할 수 있습니다. 이력서 경로는 ZIP에 존재하지만 공개 전 파일 내용도 검토하세요.

```tsx
<footer className="mt-10 border-t border-accent px-4 py-10 lg:mt-12.5 lg:px-12">
  {/* 기존 목록과 출처 문구 유지 */}
</footer>
```

## 직접 확인하기

개발자 도구의 Computed에서 lg 전후 margin-top을 비교하세요. 이메일 링크의 주소가 mailto:로 한 번만 시작하는지 확인하세요. 실제 메일을 보낼 필요는 없습니다.

import { Work } from "@/types/work";
import Image from "next/image";
import Link from "next/link";

type PosterCardProps = {
  work: Work;
};

export default function PosterCard({ work }: PosterCardProps) {
  return (
    <Link href={`/works/${work.slug}`} className="group block">
      <div className="relative aspect-238/343 overflow-hidden rounded-sm bg-card">
        <Image
          src={work.poster.src}
          alt={work.poster.alt}
          fill
          sizes="(width >= 1024px) 17vw, (width >= 768px) 25vw, (width >= 640px) 33vw, 50vw "
          className="object-cover"
        />

        {/* 포스터 카드 윗쪽 배지, new 대표 */}

        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {work.isNew && (
            <span className="rounded-sm bg-primary px-1.5 py-0.5 text-xs leading-none font-bold text-primary-foreground">
              NEW
            </span>
          )}
          {work.featured && (
            <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-xs leading-none font-bold text-background">
              대표
            </span>
          )}
        </div>

        {/* 포스터 카드 아래쪽 배지, 작업종류, 영상일 경우 영상길이 */}
        {work.kind && (
          <span className="absolute bottom-2 left-2 rounded-sm bg-background/75 px-1.5 py-0.5 text-sm leading-none font-bold inset-ring inset-ring-foreground/30">
            {work.kind}
          </span>
        )}
        {work.duration && (
          <span className="absolute right-2 bottom-2 rounded-sm bg-background/70 px-1.5 py-0.5 text-sm leading-none font-semibold tabular-nums">
            {work.duration}
          </span>
        )}
      </div>

      <p className="mt-2 truncate font-semibold text-muted-foreground group-hover:text-foreground">
        {work.title}
      </p>
    </Link>
  );
}

import { CopyLinkButton } from "@/components/copy-link-button";
import { categories } from "@/data/categories";
import { getPublishedworks } from "@/data/works";
import { LayoutGrid, Mail, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// 미리 만들어 둘 주소 목록: 공개한 작업 마다 하나씩
export function generateStaticParams() {
  return getPublishedworks().map((work) => ({ slug: work.slug }));
}

export default async function WorkDetailPage({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const work = getPublishedworks().find((item) => item.slug === slug);
  if (!work) return notFound();

  const category = categories.find((item) => item.id === work.category);

  const video = work.media.find((item) => item.type !== "image");
  const images = work.media.filter((item) => item.type === "image");

  const chips = [
    category?.label,
    work.duration,
    work.period,
    video?.vertical ? "세로 9:16" : undefined,
    work.client,
  ].filter((chip) => chip !== undefined);

  // 미리보기 상자의 비율 : 가로 영상이 기본, 세로 영상과 상세페이지는 좁고 길게(9:16)

  const isDetailPage = work.category === "detail-page";
  let previewSize = "aspect-video w-full lg:w-[38vw]";
  if (video?.vertical) previewSize = "aspect-9/16 w-1/2 sm:w-2/5 lg:w-[18vw]";
  if (isDetailPage) previewSize = "aspect-2/3 w-1/2 sm:w-2/5 lg:w-[18vw]";

  return (
    <article>
      {/*배경, 미리보기 영상*/}

      <div className="relative isolate overflow-hidden">
        {/* 배경: 흐린 그림 위에 검정 그라데이션 1장 또는 2장 */}
        <Image
          src={work.backdrop.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 scale-110 object-cover opacity-30 blur-sm"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/60 to-background/30" />
        <div className="absolute inset-x-0 -z-10 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />

        <div className="flex flex-col gap-8 px-4 pt-25.5 pb-14 lg:flex-row lg:items-center lg:gap-16 lg:px-12 lg:pt-31.5 lg:pb-20">
          {/* 미리보기 : 그림 위에 소리 없는 영상 */}
          <div
            className={`relative shrink-0 self-center overflow-hidden rounded-md bg-card shadow-2xl shadow-background lg:order-last lg:mx-auto ${previewSize}`}
          >
            <Image
              src={isDetailPage ? work.poster.src : work.backdrop.src}
              alt={work.poster.alt}
              fill
              preload
              sizes="(width >= 1024px) 38vw, 100vw"
              className="object-cover object-top"
            />

            {work.previewSrc && (
              <video
                src={work.previewSrc}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 size-full object-cover motion-reduce:hidden"
              />
            )}
          </div>

          <div className="flex max-w-2xl flex-col gap-5 lg:pl-8">
            <p className="text-sm leading-tight font-bold">
              <Link
                href={`/works?category=${work.category}`}
                className="group inline-flex items-center gap-2 text-primary text-xl  hover:underline"
              >
                <LayoutGrid
                  size={16}
                  className="text-foreground transition-transform
               group-hover:-translate-x-1"
                />
                {category?.label}
              </Link>
            </p>

            <h1
              className="text-3xl
          leading-tight
          font-extrabold
          tracking-tight
          lg:text-5xl"
            >
              {work.title}
            </h1>

            <ul className="flex flex-wrap gap-2.5">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-sm border border-primary px-2 py-0.5 text-sm
            leading-tight text-foreground/70 tabular-nums"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <p className="text-base leading-tight lg:text-lg">{work.summary}</p>

            {/*버튼 모음*/}

            <div className="mt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                className="flex h-16 min-w-56 items-center justify-center gap-2.5 rounded-full bg-foreground px-8 text-base text-background transition-colors cursor-pointer hover:bg-foreground/80 lg:text-lg font-bold"
              >
                <Play className="size-5 fill-current" />
                {isDetailPage ? "페이지 보기" : "영상 보기"}
              </button>
              <div className="flex items-center gap-4 ">
                <CopyLinkButton />
                <button
                  type="button"
                  className="flex flex-col min-w-14 items-center gap-1.5 text-sm leading-tight text-foreground/80 transition-colors cursor-pointer hover:text-foreground"
                >
                  <Mail />
                  문의하기
                </button>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-1.5 text-base leading-tight lg:text-lg">
              <div className="flex gap-4">
                <span className="w-16 shrink-0 text-subtitle">역할</span>
                <span>{work.role.join(" • ")}</span>
              </div>
              {work.tools.length > 0 && (
                <div className="flex gap-4">
                  <span className="w-16 shrink-0 text-subtitle">도구</span>
                  <span>{work.tools.join(" • ")}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 작업 이야기 - section 작업 이야기 영역 , h2 작업 이야기 */}

      <section className="mt-10 px-4 lg:mt-12.5 lg:px-12">
        <h2 className="text-xl leading-normal font-bold lg:text-2xl lg:pl-8">
          작업 이야기
        </h2>
        <div className="mt-4 grid gap-2.5 md:grid-cols-3 lg:pl-8">
          {work.description.split("\n\n").map((paragraph) => {
            const [label, body] = paragraph.split(": ");

            return (
              <div
                key={label}
                className="flex flex-col gap-2 rounded-md  bg-card p-6"
              >
                <p className="text-lg leading-tight font-bold text-primary">
                  {label}
                </p>
                <p className="leading-relaxed">{body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 긴 상세페이지: 여러 장으로 나눈 그림을 틈 없이 붙임 */}
      {isDetailPage && (
        <section className="mt-12.5 px-4 lg:px-12 2xl:px-16 lg:mt-25">
          <h2 className="text-center text-xl leading-normal font-bold lg:text-2xl">
            상세페이지 전체{" "}
            <span className="text-primary">{images.length}장</span>
          </h2>
          <div className="mt-4 max-w-215 overflow-hidden mx-auto">
            {images.map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(width >=900px) 860px, 100vw"
                className="h-auto w-full"
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

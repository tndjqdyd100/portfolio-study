"use client";

import { Mail, X } from "lucide-react";
import { useRef } from "react";

type ContactButtonProps = {
  subject: string;
};

export function ContactButton({ subject }: ContactButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="flex min-w-14 flex-col items-center gap-1.5 text-sm leading-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Mail />
        문의하기
      </button>
      <dialog
        ref={dialogRef}
        onClick={(event) => {
          // 창 안쪽이 아니라 창 바깥을 눌렀을 때만 닫는다.
          if (event.target === event.currentTarget) closeModal();
        }}
        className="m-auto w-[92vw] max-w-110 rounded-md bg-card text-foreground backdrop:bg-black/92 motion-safe:animate-fade-in motion-safe:backdrop:animate-fade-in"
      >
        <X className="size-5" />
        <div>
          <h2 className="text-xl leading-normal font-bold lg:text-2xl">
            연락하기
          </h2>
          <p className="mt-1 text-muted-foreground">
            작업 내용과 원하는 일정을 메일로 보내주세요.{" "}
          </p>
        </div>
      </dialog>
    </>
  );
}

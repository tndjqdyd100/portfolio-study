"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <button
      type="button"
      onClick={copyLink}
      className="flex flex-col min-w-14 items-center gap-1.5 text-sm leading-tight text-foreground/80 transition-colors cursor-pointer hover:text-foreground"
    >
      {copied ? (
        <>
          <Check />
          <span>복 완</span>
        </>
      ) : (
        <>
          <Link2 />
          <span>링크 복사</span>
        </>
      )}
    </button>
  );
}

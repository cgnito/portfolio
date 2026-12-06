"use client";

import { useEffect, useRef, useState } from "react";
import { homeSocialLinks, homeSubstack } from "@/data/home";

type CopyStatus = "idle" | "copied" | "failed";

type HomeSocialLinksProps = {
  className?: string;
};

export function HomeSocialLinks({ className = "" }: HomeSocialLinksProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function showStatus(status: CopyStatus) {
    setCopyStatus(status);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(
      () => setCopyStatus("idle"),
      status === "failed" ? 3000 : 2000,
    );
  }

  async function copyEmail(email: string) {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(email);
      showStatus("copied");
    } catch {
      if (fallbackCopy(email)) {
        showStatus("copied");
      } else {
        showStatus("failed");
      }
    }
  }

  return (
    <>
      <ul
        className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${className}`}
      >
        {homeSocialLinks.map((link) => (
          <li key={link.label}>
            {"email" in link ? (
              <button
                type="button"
                onClick={() => copyEmail(link.email)}
                aria-label="Copy email address"
                className="cursor-pointer text-muted underline decoration-border transition-colors hover:text-foreground hover:decoration-accent"
              >
                {emailLabel(copyStatus, link.label)}
              </button>
            ) : (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline decoration-border transition-colors hover:text-foreground hover:decoration-accent"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <a
          href={homeSubstack.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-serif text-base text-foreground underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:text-lg"
        >
          {homeSubstack.label}
        </a>
        <span className="text-xs leading-relaxed text-muted sm:text-sm">
          {homeSubstack.note}
        </span>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {statusMessage(copyStatus)}
      </span>
    </>
  );
}

function emailLabel(status: CopyStatus, label: string) {
  if (status === "copied") {
    return "Copied!";
  }

  if (status === "failed") {
    return "Copy failed";
  }

  return label;
}

function statusMessage(status: CopyStatus) {
  if (status === "copied") {
    return "Email address copied to clipboard.";
  }

  if (status === "failed") {
    return "Could not copy email address.";
  }

  return "";
}

function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

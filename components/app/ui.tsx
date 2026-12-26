"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { Gender } from "@/lib/matching";
import { useText } from "./i18n";

const TONES = {
  wine: "bg-wine text-white disabled:bg-[#8a6a5c]",
  sand: "bg-sand text-ink",
  cream: "bg-cream text-wine",
  outline: "border-2 border-sand text-white",
  berry: "bg-berry text-white",
  pine: "bg-pine text-white",
  quiet: "text-current",
};
type Tone = keyof typeof TONES;

export const buttonClass = (tone: Tone) =>
  cn(
    "flex min-h-14 items-center justify-center rounded-[18px] px-5 py-2 text-center text-lg leading-tight font-semibold disabled:cursor-default",
    TONES[tone],
  );

export function Button({ tone, className, ...props }: { tone: Tone } & React.ComponentProps<"button">) {
  return <button type="button" className={cn(buttonClass(tone), className)} {...props} />;
}

/** Full-height page on the red snowflake background, with a way back. */
export function Screen({
  back,
  title,
  children,
}: {
  back: { href: string; icon: "home" | "back" };
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="snowflake-bg flex min-h-page flex-col gap-5 px-5 pt-5 pb-6 text-ink md:gap-6 md:px-[5%] md:pt-7 md:pb-8">
      <div className="flex max-w-full items-center gap-3 self-start rounded-[20px] bg-wine-dark py-1.5 pr-5 pl-1.5 text-white">
        <BackLink {...back} />
        <span className="min-w-0 truncate text-[17px] font-semibold">{title}</span>
      </div>
      {children}
    </div>
  );
}

export function BackLink({ href, icon, className }: { href: string; icon: "home" | "back"; className?: string }) {
  const t = useText();
  return (
    <Link
      href={href}
      aria-label={icon === "home" ? t.common.home : t.common.back}
      className={cn("grid size-11 shrink-0 place-items-center rounded-[14px] bg-wine text-white", className)}
    >
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={icon === "home" ? 2 : 2.4}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d={icon === "home" ? "M4 11L12 4L20 11V20H14V14H10V20H4Z" : "M15 5L8 12L15 19"} />
      </svg>
    </Link>
  );
}

export function Panel({ dark, className, ...props }: { dark?: boolean } & React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "flex flex-col gap-[22px] rounded-[32px] px-[22px] pt-7 pb-[22px] md:rounded-[40px] md:px-10 md:pt-10 md:pb-9",
        dark ? "bg-wine-dark text-white" : "bg-cream text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function Title({ as: Tag = "h1", className, ...props }: { as?: "h1" | "h2" } & React.ComponentProps<"h1">) {
  return (
    <Tag
      className={cn(
        "font-display text-[44px] leading-[1.05] font-bold text-balance [overflow-wrap:anywhere] md:text-[54px] [[lang=am]_&]:text-[32px] [[lang=am]_&]:leading-[1.3] md:[[lang=am]_&]:text-[40px]",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  note,
  className,
  ...props
}: { label: string; note?: string } & React.ComponentProps<"input">) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        aria-describedby={note ? `${id}-note` : undefined}
        className={cn(
          "h-[54px] w-full min-w-0 rounded-2xl border-2 border-tan bg-white px-4 text-[17px] font-medium text-ink",
          className,
        )}
        {...props}
      />
      {note && (
        <p id={`${id}-note`} className="text-[15px] leading-[1.45] opacity-80">
          {note}
        </p>
      )}
    </div>
  );
}

export function GenderPicker({ value, onChange }: { value: Gender | null; onChange: (g: Gender) => void }) {
  const t = useText();
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-[15px] font-semibold">{t.form.youAre}</legend>
      <div className="grid grid-cols-2 gap-2.5">
        {(["girl", "boy"] as const).map((g) => (
          <label
            key={g}
            className="flex h-[54px] cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-tan bg-white px-4 text-[17px] font-medium text-ink has-checked:border-wine"
          >
            <input
              type="radio"
              name={name}
              checked={value === g}
              onChange={() => onChange(g)}
              className="size-5 accent-wine"
            />
            {t.form[g]}
          </label>
        ))}
      </div>
      <p className="mt-2 text-[15px] leading-[1.45] opacity-80">{t.form.genderNote}</p>
    </fieldset>
  );
}

export function ErrorText({ children, className }: { children: React.ReactNode; className?: string }) {
  // Always present, so screen readers announce text that appears in it.
  return (
    <div role="alert" className={cn(children ? "rounded-2xl bg-white px-4 py-3 text-[15px] leading-snug font-medium text-[#9b1020]" : "hidden", className)}>
      {children}
    </div>
  );
}

/** Copies text. If the browser refuses, shows it so it can be copied by hand. */
export function CopyButton({ getText, label, tone, className }: { getText: () => string; label: string; tone: Tone; className?: string }) {
  const t = useText();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <>
      <Button
        tone={tone}
        className={className}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(getText());
            setState("copied");
            setTimeout(() => setState("idle"), 2000);
          } catch {
            setState("failed");
          }
        }}
      >
        {state === "copied" ? t.common.copied : label}
      </Button>
      {state === "failed" && (
        <p className="col-span-full text-[15px] leading-snug">
          {t.common.copyFailed} <span className="font-semibold break-all select-all">{getText()}</span>
        </p>
      )}
    </>
  );
}

/** Opens the phone's share sheet, or copies the link where there isn't one. */
export function ShareButton({ path, text, tone, className }: { path: string; text: string; tone: Tone; className?: string }) {
  const t = useText();
  const [copied, setCopied] = useState(false);
  return (
    <Button
      tone={tone}
      className={className}
      onClick={async () => {
        const url = window.location.origin + path;
        try {
          if (typeof navigator.share === "function") {
            await navigator.share({ text, url });
          } else {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }
        } catch {
          // The share sheet was closed. Nothing to do.
        }
      }}
    >
      {copied ? t.common.copied : t.common.shareLink}
    </Button>
  );
}

/** The woven tibeb strip. */
export function Ribbon({
  size,
  ground = "#F7BC3B",
  center = "#420206",
  className,
}: {
  size: number;
  ground?: string;
  center?: string;
  className?: string;
}) {
  const id = useId();
  const h = size / 2;
  const q = size / 4;
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <rect width={size} height={size} fill={ground} />
          <path d={`M${h} 0L${size} ${h}L${h} ${size}L0 ${h}Z`} fill="#C2233D" />
          <path d={`M${h} ${q}L${h + q} ${h}L${h} ${h + q}L${q} ${h}Z`} fill={center} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const id = useId();
  return (
    <dialog
      aria-labelledby={id}
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-0 mt-auto w-full max-w-none flex-col gap-3.5 rounded-t-[28px] bg-white px-6 pt-7 pb-6 text-ink backdrop:bg-[rgba(11,35,40,0.72)] open:flex md:m-auto md:max-w-[480px] md:rounded-[28px]"
    >
      <h2 id={id} className="font-display text-[34px] leading-[1.1] font-bold [[lang=am]_&]:text-[26px] [[lang=am]_&]:leading-[1.35]">
        {title}
      </h2>
      {children}
    </dialog>
  );
}

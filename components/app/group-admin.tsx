"use client";

import { useState, useTransition } from "react";
import { approve, removeMember, startExchange } from "@/app/(app)/exchange/actions";
import type { GroupView } from "@/lib/exchange-types";
import { MIN_PLAYERS } from "@/lib/matching";
import { formatCode } from "@/lib/text";
import { cn } from "@/lib/utils";
import { GroupDetails } from "./group-screen";
import { useText } from "./i18n";
import { BackLink, Button, CopyButton, Dialog, ErrorText, Ribbon, ShareButton } from "./ui";

export function GroupAdmin({
  id,
  view,
  refresh,
  privatePath,
}: {
  id: string;
  view: GroupView;
  refresh: () => Promise<void>;
  privatePath: string;
}) {
  const t = useText();
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const run = (action: () => Promise<boolean>) =>
    startTransition(async () => {
      try {
        setFailed(!(await action()));
      } catch {
        setFailed(true);
      }
      await refresh();
    });

  const code = view.code ?? "";
  const count = view.members.length;
  const enough = count >= MIN_PLAYERS;
  const share = (
    <ShareButton
      path={`/exchange/join/${code}`}
      text={t.form.joinTitle(view.name)}
      tone="outline"
      className="min-h-[50px] px-4 text-base whitespace-nowrap md:px-2"
    />
  );

  return (
    <div className="flex min-h-page flex-col bg-cream text-ink md:flex-row">
      <header className="flex flex-col gap-4 bg-wine-dark px-5 pt-4 pb-5 text-white md:w-[36%] md:max-w-[440px] md:justify-between md:gap-10 md:px-9 md:pt-7 md:pb-9">
        <div className="flex items-center gap-3 md:contents">
          <BackLink href="/exchange" icon="back" />
          <div className="min-w-0 md:flex md:flex-col md:gap-7">
            <h1 className="font-display text-[29px] leading-[1.1] font-bold [overflow-wrap:anywhere] md:text-[clamp(40px,5vw,72px)] md:leading-none">
              {view.name}
            </h1>
            <div className="hidden md:block">
              <Code code={code} />
            </div>
            <div className="hidden grid-cols-2 gap-2.5 md:grid">
              <CopyButton
                getText={() => formatCode(code)}
                label={t.group.copyCode}
                tone="sand"
                className="min-h-[50px] text-base whitespace-nowrap md:px-2"
              />
              {share}
            </div>
            <GroupDetails view={view} className="hidden leading-normal text-sand md:block" />
          </div>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3 md:hidden">
          <Code code={code} />
          {share}
        </div>
        <GroupDetails view={view} className="text-[15px] leading-normal text-sand md:hidden" />
        <AdminLink path={privatePath} className="hidden text-sand md:block" />
      </header>
      <Ribbon size={20} className="h-5 w-full shrink-0 md:hidden" />
      <Ribbon size={28} className="hidden w-7 shrink-0 md:block" />

      <main className="flex min-w-0 flex-1 flex-col md:gap-9 md:px-[5%] md:max-w-[1060px] md:pt-11 md:pb-9">
        <div className="flex flex-1 flex-col gap-[22px] px-5 pt-5 pb-6 md:flex-none md:p-0 lg:flex-row-reverse lg:items-start lg:gap-14">
          <section className="min-w-0 lg:flex-1">
            <Heading>{t.group.asking}</Heading>
            {view.requests.length === 0 && <p className="py-3 text-cocoa">{t.group.nobodyAsking}</p>}
            <ul aria-live="polite">
              {view.requests.map((p) => (
                <li
                  key={p.id}
                  className="flex min-h-[62px] flex-wrap items-center justify-end gap-x-2 border-b border-line py-1"
                >
                  <span className="min-w-0 flex-1 basis-24 text-[17px] font-semibold [overflow-wrap:anywhere] md:text-lg">
                    {p.name}
                  </span>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => run(() => removeMember(id, p.id))}
                    className="h-11 rounded-[14px] px-3 text-[15px] font-semibold text-cocoa"
                  >
                    {t.group.decline}
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => run(() => approve(id, p.id))}
                    className="h-11 rounded-[14px] bg-wine-dark px-4 text-[15px] font-bold text-white"
                  >
                    {t.group.approve}
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section className="min-w-0 lg:flex-1">
            <Heading>{t.group.peopleIn(count)}</Heading>
            <ul>
              {view.members.map((m) => {
                const tags = [m.isMe && t.group.you, m.isOwner && t.group.admin].filter(Boolean).join(", ");
                return (
                  <li key={m.id} className="flex min-h-[54px] items-center gap-2 border-b border-line">
                    <span className="min-w-0 flex-1 text-[17px] font-medium [overflow-wrap:anywhere] md:text-lg">
                      {m.name}
                      {tags && ` (${tags})`}
                    </span>
                    {!m.isOwner && (
                      <button
                        type="button"
                        disabled={pending}
                        aria-label={t.group.removeName(m.name)}
                        onClick={() => run(() => removeMember(id, m.id))}
                        className="h-11 rounded-[14px] -mr-2 px-2 text-[15px] font-semibold text-cocoa"
                      >
                        {t.group.remove}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
          <AdminLink path={privatePath} className="text-cocoa md:hidden" />
        </div>

        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-line bg-white px-5 pt-3.5 pb-5 md:static md:rounded-3xl md:border-0 md:px-7 md:py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-7">
          <div className="flex flex-1 flex-col gap-2 text-[15px] leading-[1.4] text-cocoa md:text-base lg:max-w-[540px]">
            <p>
              {!enough ? t.group.needMore : count < 6 ? t.group.canStart : t.group.enough}{" "}
              <span className="hidden md:inline">{t.group.startNote}</span>
            </p>
            <ErrorText>{failed && t.common.offline}</ErrorText>
          </div>
          <Button tone="wine" disabled={!enough || pending} onClick={() => setConfirming(true)} className="md:px-8">
            {t.group.start}
          </Button>
        </div>
      </main>

      {confirming && (
        <Dialog title={t.group.confirmTitle(count)} onClose={() => setConfirming(false)}>
          <p className="leading-[1.45]">{t.group.confirmText}</p>
          <Button
            tone="wine"
            disabled={pending || !enough}
            onClick={() => {
              setConfirming(false);
              run(() => startExchange(id));
            }}
          >
            {t.group.startNow}
          </Button>
          <Button tone="quiet" className="min-h-12 text-base" onClick={() => setConfirming(false)}>
            {t.group.notYet}
          </Button>
        </Dialog>
      )}
    </div>
  );
}

function Code({ code }: { code: string }) {
  const t = useText();
  return (
    <div>
      <div className="text-sm text-sand md:text-[15px]">{t.group.code}</div>
      <div className="font-display text-[50px] leading-none font-bold whitespace-nowrap text-sand md:text-[clamp(48px,5.4vw,70px)]">
        {formatCode(code)}
      </div>
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-1.5 text-lg font-semibold md:mb-2.5 md:text-2xl">{children}</h2>;
}

function AdminLink({ path, className }: { path: string; className?: string }) {
  const t = useText();
  return (
    <div className={cn("text-[15px] leading-normal", className)}>
      <p>{t.group.adminLink}</p>
      <CopyButton
        getText={() => window.location.origin + path}
        label={t.group.copyLink}
        tone="quiet"
        className="min-h-11 px-0 text-[15px] underline"
      />
    </div>
  );
}

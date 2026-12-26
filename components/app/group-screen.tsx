"use client";

import Link from "next/link";
import { useState } from "react";
import type { GroupView } from "@/lib/exchange-types";
import { formatCode } from "@/lib/text";
import { cn } from "@/lib/utils";
import { SleepingBox } from "./art";
import { GroupAdmin } from "./group-admin";
import { GroupReveal } from "./group-reveal";
import { useText } from "./i18n";
import { buttonClass, CopyButton, Panel, Screen, ShareButton, Title } from "./ui";
import { useGroup } from "./use-group";

const BACK = { href: "/exchange", icon: "back" } as const;

export function GroupScreen({
  id,
  initial,
  privatePath,
}: {
  id: string;
  initial: GroupView | null;
  privatePath: string;
}) {
  const t = useText();
  const { view, refresh, secondsLeft } = useGroup(id, initial);
  const [seenCode, setSeenCode] = useState(false);

  if (!view) {
    return (
      <Screen back={BACK} title={t.exchange.title}>
        <main className="mx-auto w-full max-w-[520px] md:my-auto">
          <Panel>
            <Title>{t.group.goneTitle}</Title>
            <p className="text-[17px] leading-[1.45]">{t.group.goneText}</p>
            <Link href="/exchange" className={buttonClass("wine")}>
              {t.exchange.title}
            </Link>
          </Panel>
        </main>
      </Screen>
    );
  }

  if (view.revealAt !== null) {
    return <GroupReveal id={id} view={view} secondsLeft={secondsLeft} refresh={refresh} privatePath={privatePath} />;
  }

  if (view.me.isOwner) {
    const alone = view.requests.length === 0 && view.members.every((m) => m.isMe);
    return alone && !seenCode ? (
      <GroupReady view={view} privatePath={privatePath} onContinue={() => setSeenCode(true)} />
    ) : (
      <GroupAdmin id={id} view={view} refresh={refresh} privatePath={privatePath} />
    );
  }

  return (
    <Screen back={BACK} title={view.name}>
      <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col gap-5 md:my-auto md:flex-none">
        <Panel aria-live="polite">
          {view.me.status === "pending" ? (
            <>
              <SleepingBox className="w-[150px] self-center" />
              <div className="flex flex-col gap-3 text-center">
                <Title>{t.group.waitingTitle}</Title>
                <p className="text-[17px] leading-[1.45] [overflow-wrap:anywhere]">
                  {t.group.waitingText(view.me.name)}
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                <Title>{t.group.inTitle}</Title>
                <p className="text-[17px] leading-[1.45]">{t.group.inText(view.members.length)}</p>
              </div>
              <GroupDetails view={view} className="text-cocoa" />
              <ul>
                {view.members.map((m) => (
                  <li
                    key={m.id}
                    className="border-t border-line py-[13px] text-[17px] font-medium [overflow-wrap:anywhere]"
                  >
                    {m.name}
                    {m.isMe && ` (${t.group.you})`}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Panel>
        <PrivateLink path={privatePath} text={t.group.privateLink} className="mt-auto md:mt-0" />
      </main>
    </Screen>
  );
}

function GroupReady({
  view,
  privatePath,
  onContinue,
}: {
  view: GroupView;
  privatePath: string;
  onContinue: () => void;
}) {
  const t = useText();
  const code = view.code ?? "";
  return (
    <Screen back={BACK} title={view.name}>
      <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col gap-5 md:my-auto md:flex-none lg:grid lg:max-w-[1040px] lg:grid-cols-2">
        <Panel dark className="text-center lg:flex-1 lg:justify-center">
          <Title>{t.group.ready}</Title>
          <div>
            <div className="text-[15px] text-sand">{t.group.code}</div>
            <div className="mt-1.5 font-display text-[clamp(48px,18vw,84px)] leading-none font-bold whitespace-nowrap text-sand md:text-[100px]">
              {formatCode(code)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <CopyButton getText={() => formatCode(code)} label={t.group.copyCode} tone="sand" />
            <ShareButton path={`/exchange/join/${code}`} text={t.form.joinTitle(view.name)} tone="outline" />
          </div>
        </Panel>
        <div className="flex flex-1 flex-col gap-5">
          <PrivateLink path={privatePath} text={t.group.saveAdminLink} />
          <Panel className="flex-none gap-3.5 md:py-8">
            <h2 className="text-xl font-semibold">{t.group.next}</h2>
            <ol className="flex list-decimal flex-col gap-3 pl-[22px] leading-[1.45]">
              {t.group.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Panel>
          <button type="button" onClick={onContinue} className={`${buttonClass("cream")} mt-auto min-h-[60px]`}>
            {t.group.seeRequests}
          </button>
        </div>
      </main>
    </Screen>
  );
}

export function GroupDetails({ view, className }: { view: GroupView; className?: string }) {
  const t = useText();
  if (view.budget === null && view.date === null) return null;
  return (
    <div className={className}>
      {view.date !== null && <p>{t.group.date(t.formatDate(view.date))}</p>}
      {view.budget !== null && <p>{t.group.budget(view.budget)}</p>}
    </div>
  );
}

export function PrivateLink({ path, text, className }: { path: string; text: string; className?: string }) {
  const t = useText();
  return (
    <div
      className={cn(
        "mx-auto w-full rounded-[22px] bg-wine-dark px-[22px] py-3 text-[15px] leading-[1.45] text-sand md:flex md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:px-10",
        className,
      )}
    >
      <p className="md:flex-1">{text}</p>
      <CopyButton
        getText={() => window.location.origin + path}
        label={t.group.copyLink}
        tone="quiet"
        className="min-h-11 shrink-0 px-0 text-[15px] whitespace-nowrap text-white underline"
      />
    </div>
  );
}

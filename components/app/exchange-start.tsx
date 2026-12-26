"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { MyGroup } from "@/lib/exchange-types";
import { formatCode, normalizeCode } from "@/lib/text";
import { cn } from "@/lib/utils";
import { CreateForm } from "./create-form";
import { useText } from "./i18n";
import { Button, buttonClass, ErrorText, Panel, Screen, Title } from "./ui";

export function ExchangeStart({ groups }: { groups: MyGroup[] }) {
  const t = useText();
  return (
    <Screen back={{ href: "/", icon: "home" }} title={t.exchange.title}>
      <main className="mx-auto flex w-full max-w-[520px] flex-col gap-5 md:my-auto lg:max-w-[1120px] lg:flex-row lg:items-start lg:gap-6">
        <div className="flex flex-col gap-5 lg:w-[400px] lg:shrink-0 lg:gap-6">
          {groups.length > 0 && <MyGroups groups={groups} />}
          <CodeForm />
          <Panel dark className="gap-4 lg:hidden">
            <div>
              <h2 className="mb-1.5 text-xl font-semibold">{t.exchange.ownTitle}</h2>
              <p className="text-[15px] leading-[1.45] text-sand">{t.exchange.ownText}</p>
            </div>
            <Link href="/exchange/new" className={buttonClass("sand")}>
              {t.exchange.create}
            </Link>
          </Panel>
        </div>
        <Panel dark className="hidden min-w-0 flex-1 lg:flex">
          <Title as="h2" className="text-sand">
            {t.exchange.ownTitleWide}
          </Title>
          <CreateForm dark />
        </Panel>
      </main>
    </Screen>
  );
}

function CodeForm() {
  const t = useText();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [bad, setBad] = useState(false);

  return (
    <Panel className="min-w-0 lg:px-8">
      <Title className="lg:text-[44px]">{t.exchange.gotCode}</Title>
      <form
        className="contents"
        onSubmit={(e) => {
          e.preventDefault();
          const clean = normalizeCode(code);
          setBad(clean.length !== 6);
          if (clean.length === 6) router.push(`/exchange/join/${clean}`);
        }}
      >
        <div className="flex flex-col gap-2.5">
          <label htmlFor="code" className="text-[15px] font-semibold">
            {t.exchange.typeCode}
          </label>
          <input
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={formatCode("GNB27K")}
            maxLength={9}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="h-[72px] w-full rounded-[18px] border-2 border-wine bg-white px-4 text-center text-[30px] font-semibold tracking-[4px] uppercase placeholder:text-tan/60"
          />
        </div>
        <ErrorText>{bad && t.errors.notFound}</ErrorText>
        <Button type="submit" tone="wine">
          {t.exchange.find}
        </Button>
      </form>
      <p className="hidden text-[15px] leading-[1.45] text-cocoa lg:block">{t.exchange.nextHint}</p>
    </Panel>
  );
}

function MyGroups({ groups }: { groups: MyGroup[] }) {
  const t = useText();
  return (
    <section aria-label={t.exchange.myGroups} className="rounded-3xl bg-cream py-1 pr-2.5 pl-[22px]">
      <ul className="divide-y divide-line">
        {groups.map((g) => (
          <li key={g.id}>
            <Link href={`/exchange/g/${g.id}`} className="flex min-h-16 items-center gap-3 rounded-2xl">
              <span className="min-w-0 flex-1 text-[17px] font-semibold [overflow-wrap:anywhere]">{g.name}</span>
              <span
                className={cn(
                  "rounded-[14px] px-3.5 py-2 text-sm font-semibold",
                  g.state === "box" || g.state === "requests" ? "bg-wine text-white" : "text-cocoa",
                )}
              >
                {t.exchange.states[g.state]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

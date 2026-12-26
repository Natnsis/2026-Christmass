"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { askToJoin, type FormError } from "@/app/(app)/exchange/actions";
import type { Gender } from "@/lib/matching";
import { formatCode } from "@/lib/text";
import { useText } from "./i18n";
import { Button, buttonClass, ErrorText, Field, GenderPicker, Panel, Screen, Title } from "./ui";
import { useSubmit } from "./use-submit";

export function JoinScreen({ code, group }: { code: string; group: { name: string } | { error: FormError } }) {
  const t = useText();
  return (
    <Screen back={{ href: "/exchange", icon: "back" }} title={formatCode(code)}>
      <main className="mx-auto w-full max-w-[520px] md:my-auto">
        <Panel>
          {"error" in group ? (
            <>
              <Title>{t.exchange.gotCode}</Title>
              <p className="text-[17px] leading-[1.45]">{t.errors[group.error]}</p>
              <Link href="/exchange" className={buttonClass("wine")}>
                {t.form.findAnother}
              </Link>
            </>
          ) : (
            <JoinForm code={code} name={group.name} />
          )}
        </Panel>
      </main>
    </Screen>
  );
}

function JoinForm({ code, name: groupName }: { code: string; name: string }) {
  const t = useText();
  const router = useRouter();
  const [name, setName] = useState("");
  const [wishlist, setWishlist] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);
  const { submit, pending, message } = useSubmit((id) => router.push(`/exchange/g/${id}`));

  return (
    <form
      noValidate
      className="contents"
      onSubmit={(e) => {
        e.preventDefault();
        submit(() => askToJoin({ code, name, gender, wishlist }));
      }}
    >
      <Title>{t.form.joinTitle(groupName)}</Title>
      <Field
        label={t.form.yourName}
        maxLength={30}
        autoComplete="given-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <GenderPicker value={gender} onChange={setGender} />
      <Field
        label={t.form.wishlist}
        note={t.form.wishlistNote}
        maxLength={120}
        value={wishlist}
        onChange={(e) => setWishlist(e.target.value)}
      />
      <ErrorText>{message}</ErrorText>
      <Button type="submit" tone="wine" disabled={pending}>
        {t.form.submitJoin}
      </Button>
      <p className="text-center text-[15px] leading-[1.45] text-cocoa">{t.form.adminLetsIn}</p>
    </form>
  );
}

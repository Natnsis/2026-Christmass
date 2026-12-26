"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createGroup } from "@/app/(app)/exchange/actions";
import type { Gender } from "@/lib/matching";
import { cn } from "@/lib/utils";
import { useText } from "./i18n";
import { Button, ErrorText, Field, GenderPicker } from "./ui";
import { useSubmit } from "./use-submit";

export function CreateForm({ dark }: { dark?: boolean }) {
  const t = useText();
  const router = useRouter();
  const [form, setForm] = useState({ groupName: "", name: "", wishlist: "", budget: "", date: "" });
  const [takingPart, setTakingPart] = useState(true);
  const [gender, setGender] = useState<Gender | null>(null);
  const { submit, pending, message } = useSubmit((id) => router.push(`/exchange/g/${id}`));

  const bind = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <form
      noValidate
      className="flex flex-col gap-[22px] lg:grid lg:grid-cols-2 lg:gap-x-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(() => createGroup({ ...form, takingPart, gender }));
      }}
    >
      <Field label={t.form.groupName} maxLength={40} {...bind("groupName")} />
      <Field label={t.form.yourName} maxLength={30} autoComplete="given-name" {...bind("name")} />
      <label className="flex min-h-12 cursor-pointer items-center gap-3 text-[17px] font-medium lg:col-span-2 lg:-my-2">
        <input
          type="checkbox"
          checked={takingPart}
          onChange={(e) => setTakingPart(e.target.checked)}
          className={cn("size-6", dark ? "accent-sand" : "accent-wine")}
        />
        {t.form.takingPart}
      </label>
      {takingPart && (
        <>
          <GenderPicker value={gender} onChange={setGender} />
          <Field label={t.form.wishlist} note={t.form.wishlistNote} maxLength={120} {...bind("wishlist")} />
        </>
      )}
      <div className="grid gap-[22px] lg:contents">
        <Field label={t.form.budget} inputMode="numeric" maxLength={7} {...bind("budget")} />
        <Field label={t.form.date} type="date" {...bind("date")} />
      </div>
      <ErrorText className="lg:col-span-2">{message}</ErrorText>
      <Button type="submit" tone={dark ? "sand" : "wine"} disabled={pending} className="lg:col-span-2">
        {t.form.submitCreate}
      </Button>
    </form>
  );
}

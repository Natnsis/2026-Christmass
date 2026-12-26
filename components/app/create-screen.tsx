"use client";

import { CreateForm } from "./create-form";
import { useText } from "./i18n";
import { Panel, Screen, Title } from "./ui";

export function CreateScreen() {
  const t = useText();
  return (
    <Screen back={{ href: "/exchange", icon: "back" }} title={t.form.newGroup}>
      <main className="mx-auto w-full max-w-[520px] md:my-auto lg:max-w-[760px]">
        <Panel>
          <Title>{t.form.createTitle}</Title>
          <CreateForm />
        </Panel>
      </main>
    </Screen>
  );
}

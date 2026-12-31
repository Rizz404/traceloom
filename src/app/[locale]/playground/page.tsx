import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Playground } from "./playground";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("playground"))("title") };
}

export default async function PlaygroundPage() {
  const t = await getTranslations("playground");
  return (
    <main>
      <div className="page-head band">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
      </div>
      <Playground />
    </main>
  );
}

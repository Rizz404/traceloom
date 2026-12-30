import { createTranslator } from "next-intl";
import { db } from "@/db";
import { currentUser } from "@/lib/auth";
import { exportBackup } from "@/rounds/backup";
import { toMarkdown } from "@/rounds/markdown";

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return new Response("Not signed in", { status: 401 });
  const locale = new URL(request.url).searchParams.get("locale") === "en" ? "en" : "id";
  const messages = (await import(`../../../../../messages/${locale}.json`)).default;
  const t = createTranslator({ locale, messages });
  return new Response(toMarkdown(await exportBackup(db, user.id), locale, t as never), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "content-disposition": 'attachment; filename="traceloom.md"',
      "cache-control": "no-store",
    },
  });
}

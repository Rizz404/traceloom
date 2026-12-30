import { db } from "@/db";
import { currentUser } from "@/lib/auth";
import { exportBackup } from "@/rounds/backup";

export async function GET() {
  const user = await currentUser();
  if (!user) return new Response("Not signed in", { status: 401 });
  return Response.json(await exportBackup(db, user.id), {
    headers: {
      "Content-Disposition": 'attachment; filename="traceloom-progress.json"',
      "Cache-Control": "private, no-store",
    },
  });
}

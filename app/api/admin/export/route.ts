import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function csvCell(value: string | number | boolean) {
  const text = String(value).replaceAll('"', '""');
  return `"${text}"`;
}

export async function GET() {
  const session = await auth();
  if (!session?.user) return new Response("Unauthorized", { status: 401 });

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const rows = [
    ["id", "name", "email", "message", "read", "createdAt"].join(","),
    ...messages.map((m) =>
      [m.id, m.name, m.email, m.message, m.read, m.createdAt.toISOString()]
        .map(csvCell)
        .join(","),
    ),
  ];

  return new Response(rows.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contact-messages.csv"',
    },
  });
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
}

async function toggleRead(formData: FormData) {
  "use server";
  await requireAdmin();
  const id = Number(formData.get("id"));
  const read = formData.get("read") === "true";
  if (!Number.isInteger(id)) return;
  await prisma.contactMessage.update({ where: { id }, data: { read: !read } });
  revalidatePath("/admin");
}

async function deleteMessage(formData: FormData) {
  "use server";
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin");
}

async function markAllRead() {
  "use server";
  await requireAdmin();
  await prisma.contactMessage.updateMany({ where: { read: false }, data: { read: true } });
  revalidatePath("/admin");
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string }>;
}) {
  await requireAdmin();
  const { q = "", filter = "all" } = await searchParams;
  const query = q.trim();

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [total, unread, today, messages] = await Promise.all([
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.contactMessage.count({ where: { createdAt: { gte: startOfToday } } }),
    prisma.contactMessage.findMany({
      where: {
        ...(filter === "unread" ? { read: false } : filter === "read" ? { read: true } : {}),
        ...(query
          ? {
              OR: [
                { name: { contains: query, mode: "insensitive" as const } },
                { email: { contains: query, mode: "insensitive" as const } },
                { message: { contains: query, mode: "insensitive" as const } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const tab = (value: string, label: string) => (
    <Link
      href={`/admin?filter=${value}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        filter === value ? "bg-[#AE93B5] text-black" : "border border-white/15 text-white/80 hover:bg-white/10"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <main className="min-h-screen bg-[#141017] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#AE93B5]">Kaleb Worku</p>
            <h1 className="mt-1 text-3xl font-bold">Admin inbox</h1>
            <p className="mt-1 text-sm text-white/60">Customer messages from your contact form.</p>
          </div>
          <div className="flex gap-2">
            <a href="/api/admin/export" className="rounded-xl bg-[#AE93B5] px-4 py-2 text-sm font-semibold text-black hover:opacity-90">Export CSV</a>
            <Link href="/" className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">View site</Link>
            <form action={async () => { "use server"; await signOut({ redirectTo: "/admin/login" }); }}>
              <button className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">Log out</button>
            </form>
          </div>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total messages", value: total },
            { label: "Unread", value: unread },
            { label: "Today", value: today },
          ].map((s) => (
            <div key={s.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-white/60">{s.label}</p>
              <p className="mt-1 text-3xl font-bold text-[#AE93B5]">{s.value}</p>
            </div>
          ))}
        </section>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {tab("all", "All")}
          {tab("unread", `Unread (${unread})`)}
          {tab("read", "Read")}
          <form action={markAllRead} className="ml-auto">
            <button className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">Mark all read</button>
          </form>
        </div>

        <form method="get" className="mt-4 flex gap-2">
          <input type="hidden" name="filter" value={filter} />
          <input name="q" defaultValue={query} placeholder="Search name, email, or message..."
            className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-[#AE93B5]" />
          <button className="rounded-xl bg-[#AE93B5] px-5 font-semibold text-black hover:opacity-90">Search</button>
          {query ? (
            <Link href={`/admin?filter=${filter}`} className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold hover:bg-white/10">Clear</Link>
          ) : null}
        </form>

        <div className="mt-6 space-y-4">
          {messages.length === 0 ? (
            <p className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/70">No messages match.</p>
          ) : messages.map((m) => (
            <article key={m.id} className={`rounded-3xl border p-6 ${m.read ? "border-white/10 bg-white/5" : "border-[#AE93B5]/60 bg-[#AE93B5]/10"}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                  {m.name}
                  {!m.read ? <span className="rounded-full bg-[#AE93B5] px-2 py-0.5 text-xs font-bold text-black">NEW</span> : null}
                </h2>
                <time className="text-xs text-white/50">{new Date(m.createdAt).toLocaleString()}</time>
              </div>
              <a href={`mailto:${m.email}`} className="mt-1 inline-block text-sm text-[#AE93B5] hover:underline">{m.email}</a>
              <p className="mt-3 whitespace-pre-wrap leading-7 text-white/85">{m.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <details className="relative">
                  <summary className="cursor-pointer list-none rounded-lg bg-[#AE93B5] px-3 py-1.5 text-sm font-semibold text-black hover:opacity-90 [&::-webkit-details-marker]:hidden">Reply ▾</summary>
                  <div className="absolute bottom-full left-0 z-20 mb-2 w-52 overflow-hidden rounded-2xl border border-white/15 bg-[#241a30] shadow-2xl">
                   <a target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m.email)}&su=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="flex items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-white/10">✉️ Gmail</a>
                   <a target="_blank" rel="noreferrer" href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(m.email)}&subject=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="flex items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-white/10">📧 Outlook</a>
                   <a target="_blank" rel="noreferrer" href={`https://compose.mail.yahoo.com/?to=${encodeURIComponent(m.email)}&subject=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="flex items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-white/10">💌 Yahoo Mail</a>
                   <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="flex items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-white/10">📱 Default mail app</a>
                  </div>
                 </details>
                <form action={toggleRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="read" value={String(m.read)} />
                  <button className="rounded-lg border border-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/10">
                    {m.read ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <button className="rounded-lg border border-red-400/40 px-3 py-1.5 text-sm font-semibold text-red-200 hover:bg-red-500/15">Delete</button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

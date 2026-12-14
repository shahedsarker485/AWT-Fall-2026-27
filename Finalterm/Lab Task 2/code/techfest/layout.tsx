import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 [color-scheme:light]">
      <nav className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
        <Link href="/techfest" className="text-xl font-bold">
          AIUB Tech Fest 2026
        </Link>

        <div className="flex gap-6">
          <Link href="/techfest" className="hover:text-sky-400">
            Home
          </Link>
          <Link href="/techfest/events" className="hover:text-sky-400">
            Events
          </Link>
          <Link href="/techfest/register" className="hover:text-sky-400">
            Register
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl p-6">{children}</main>
    </div>
  );
}
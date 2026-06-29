import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-10 text-center shadow">
        <h1 className="text-4xl font-bold text-slate-900">
          Sales Dashboard
        </h1>

        <p className="mt-4 text-slate-600">
          Final Frontend Project built with Next.js, TypeScript, Tailwind CSS and Recharts.
        </p>

        <Link
          href="/dashboard"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
        >
          Open Dashboard
        </Link>
      </section>
    </main>
  );
}
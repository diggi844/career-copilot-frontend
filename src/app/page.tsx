import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="max-w-7xl mx-auto px-6 py-24">

        <h1 className="text-6xl font-bold">
          AI Data Analyst Interview Coach
        </h1>

        <p className="mt-6 text-xl text-slate-300 max-w-3xl">
          Upload your resume, get ATS analysis,
          improve your profile, practice mock interviews,
          and discover suitable career opportunities.
        </p>

        <Link
          href="/dashboard"
          className="inline-block mt-10 bg-blue-600 px-6 py-3 rounded-lg"
        >
          Get Started
        </Link>

      </section>

    </main>
  );
}
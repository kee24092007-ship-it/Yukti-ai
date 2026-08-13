import { useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function RecruiterDashboard() {
  const { user, signOut } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-10 rounded-3xl bg-white/90 p-6 shadow-soft dark:bg-slate-900/90">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">
                Recruiter dashboard
              </p>
              <h1 className="mt-3 text-3xl font-semibold">
                Welcome, {user?.email?.split("@")[0] ?? "Recruiter"}.
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Manage jobs, review candidates, and analyze interview
                performance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"
                onClick={signOut}
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Active jobs", value: "8" },
            { title: "Candidates", value: "42" },
            { title: "Completed interviews", value: "18" },
            { title: "Pending reviews", value: "6" },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                {card.title}
              </p>
              <p className="mt-4 text-3xl font-semibold">{card.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[2fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Recent candidates
            </p>
            <h2 className="mt-3 text-xl font-semibold">
              Latest interview submissions
            </h2>
            <div className="mt-6 space-y-4">
              {["Amelia Johnson", "Ethan Chen", "Priya Singh"].map((name) => (
                <div
                  key={name}
                  className="rounded-3xl border border-slate-200/70 p-4 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/80"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-sm text-slate-500">
                        Frontend developer interview
                      </p>
                    </div>
                    <p className="text-sm text-slate-500">89%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Recruiter summary
            </p>
            <h2 className="mt-3 text-xl font-semibold">Insights at a glance</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <p>Average candidate score: 86%</p>
              <p>Open job slots: 8</p>
              <p>Pending interview reports: 6</p>
              <p>Top skill demand: React, Python, System design</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

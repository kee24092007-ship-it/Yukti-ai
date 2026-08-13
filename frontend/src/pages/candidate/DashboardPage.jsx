import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import { ArrowRight, Briefcase, Clock3, Star, UserCheck } from "lucide-react";

export default function CandidateDashboard() {
  const { user, signOut } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-10 flex flex-col gap-4 rounded-3xl bg-white/90 p-6 shadow-soft dark:bg-slate-900/90">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">
                Candidate dashboard
              </p>
              <h1 className="mt-3 text-3xl font-semibold">
                Welcome back, {user?.email?.split("@")[0] ?? "Candidate"}.
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Review your latest interviews, update your resume, and launch a
                new practice run.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={signOut}
                className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"
              >
                Logout
              </button>
              <button className="inline-flex items-center rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Start Interview <ArrowRight className="ml-2" size={16} />
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Total interviews
                </p>
                <p className="mt-4 text-3xl font-semibold">12</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Average score
                </p>
                <p className="mt-4 text-3xl font-semibold">84%</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Best score
                </p>
                <p className="mt-4 text-3xl font-semibold">93%</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Resume status
                </p>
                <p className="mt-4 text-3xl font-semibold">Completed</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Progress
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold">
                    Preparation score
                  </h2>
                </div>
                <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-400">
                  Up to date
                </div>
              </div>
              <div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-500 to-sky-400"></div>
              </div>
              <div className="mt-4 flex gap-4 text-sm text-slate-500">
                <span>Resume complete</span>
                <span>Target role aligned</span>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Recent interviews
                  </p>
                  <h2 className="mt-3 text-xl font-semibold">
                    Your latest practice sessions
                  </h2>
                </div>
                <button className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200">
                  View all
                </button>
              </div>
              <div className="mt-6 space-y-4">
                {["Product Manager", "Frontend Developer", "Data Analyst"].map(
                  (role) => (
                    <div
                      key={role}
                      className="rounded-3xl border border-slate-200/70 p-4 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/80"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold">{role}</p>
                          <p className="text-sm text-slate-500">
                            Completed 2 days ago
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Star size={18} className="text-amber-400" />
                          89%
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                    Candidate profile
                  </p>
                  <h2 className="mt-3 text-xl font-semibold">
                    Complete your profile
                  </h2>
                </div>
                <div className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
                  80%
                </div>
              </div>
              <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
                  <UserCheck size={18} className="text-cyan-500" />
                  <span>Upload resume</span>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
                  <Briefcase size={18} className="text-cyan-500" />
                  <span>Set target role</span>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
                  <Clock3 size={18} className="text-cyan-500" />
                  <span>Schedule interview</span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900/90">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                Target role
              </p>
              <h2 className="mt-3 text-xl font-semibold">
                Senior Software Engineer
              </h2>
              <p className="mt-3 text-sm text-slate-500">
                Resume analysis is ready for this role. Practice technical,
                behavioral, and coding rounds with AI support.
              </p>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}

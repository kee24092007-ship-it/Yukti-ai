import { useContext } from "react";
import { Link } from "react-router-dom";
import ThemeContext from "../context/ThemeContext";
import { Moon, Sun, ArrowRight } from "lucide-react";

export default function HomePage() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div>
          <span className="text-2xl font-bold">YUKTI AI</span>
        </div>
        <nav className="hidden gap-6 md:flex text-slate-300">
          <a href="#how" className="hover:text-white">
            How It Works
          </a>
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#candidates" className="hover:text-white">
            Candidates
          </a>
          <a href="#recruiters" className="hover:text-white">
            Recruiters
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <a href="/privacy" className="hover:text-white">
            Privacy
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm text-slate-300 hover:text-white">
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-white/90"
          >
            Get Started
          </Link>
          <button
            onClick={toggleTheme}
            className="rounded-full bg-slate-800 p-2 text-slate-100 transition hover:bg-slate-700"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full bg-slate-800/70 px-4 py-2 text-sm text-slate-200">
              Intelligent Interviews. Smarter Preparation.
            </div>
            <div className="space-y-6">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Your AI-Powered Interview Starts Here.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                Practice, evaluate, and improve your interview performance with
                a real-time AI interviewer designed around your resume, skills,
                and target role.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Start Interview <ArrowRight className="ml-2" size={16} />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-900/80 px-6 py-3 text-slate-200 transition hover:border-slate-400"
              >
                Explore Platform
              </a>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-soft">
            <div className="space-y-4">
              <div className="h-72 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-6 text-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
                      Interview room
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold">
                      Live AI coaching interface
                    </h2>
                  </div>
                  <div className="rounded-full border border-white/10 bg-slate-950/90 px-3 py-2 text-sm">
                    Live
                  </div>
                </div>
                <div className="mt-8 grid gap-4">
                  <div className="rounded-3xl bg-slate-950/70 p-4">
                    <p className="text-sm uppercase text-slate-400">Question</p>
                    <p className="mt-2 text-lg font-semibold">
                      Tell me about your latest project and how you solved a
                      hard problem.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-3xl bg-slate-950/70 p-4">
                      Mic ready
                    </div>
                    <div className="rounded-3xl bg-slate-950/70 p-4">
                      Face detected
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                  <p className="uppercase tracking-[0.25em] text-slate-500">
                    Adaptive AI
                  </p>
                  <p className="mt-3 font-semibold text-slate-100">
                    Dynamic follow-up questions based on your answers.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                  <p className="uppercase tracking-[0.25em] text-slate-500">
                    Coding Round
                  </p>
                  <p className="mt-3 font-semibold text-slate-100">
                    Real code evaluation with Judge0 and test-case feedback.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="how"
          className="mt-24 rounded-[32px] border border-white/10 bg-slate-900/80 p-10 shadow-soft"
        >
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              How it works
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              A complete hiring and preparation engine
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              From resume upload to live interview, coding challenge, and
              AI-generated feedback, YUKTI AI gives candidates and recruiters a
              single intuitive workflow.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                1. Prepare
              </p>
              <p className="mt-4 text-lg font-semibold text-white">
                Upload your resume and configure your role.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                2. Practice
              </p>
              <p className="mt-4 text-lg font-semibold text-white">
                Take a live AI interview with voice, video, and adaptive
                follow-ups.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                3. Improve
              </p>
              <p className="mt-4 text-lg font-semibold text-white">
                Receive AI evaluation and reports with actionable feedback.
              </p>
            </div>
          </div>
        </section>

        <section id="features" className="mt-24 grid gap-8 lg:grid-cols-3">
          <div className="rounded-[28px] bg-slate-900/80 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-white">
              Personalized Interview
            </h3>
            <p className="mt-4 text-slate-300">
              Built from your resume, target role, and experience level with
              tailored questions.
            </p>
          </div>
          <div className="rounded-[28px] bg-slate-900/80 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-white">
              Live AI Interview
            </h3>
            <p className="mt-4 text-slate-300">
              Voice-driven transcript, follow-ups, timers, and interview state
              saved in your account.
            </p>
          </div>
          <div className="rounded-[28px] bg-slate-900/80 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-white">
              Recruiter Toolkit
            </h3>
            <p className="mt-4 text-slate-300">
              Job creation, candidate invitations, comparison metrics, and
              reports.
            </p>
          </div>
        </section>

        <section id="candidates" className="mt-24 grid gap-10 lg:grid-cols-2">
          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-10 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              For Candidates
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              Practice with a recruiter-like AI interviewer.
            </h2>
            <ul className="mt-6 space-y-3 text-slate-300">
              <li>Resume parsing and AI analysis</li>
              <li>Live speech interview with follow-ups</li>
              <li>Coding challenges with Judge0 feedback</li>
              <li>Detailed performance reports</li>
            </ul>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-10 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              For Recruiters
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              Manage jobs, interview candidates, and compare performance.
            </h2>
            <ul className="mt-6 space-y-3 text-slate-300">
              <li>Create role-specific question sets</li>
              <li>Invite candidates and review reports</li>
              <li>Track scores and candidate progress</li>
              <li>Secure cloud storage and audit logs</li>
            </ul>
          </div>
        </section>

        <section
          id="pricing"
          className="mt-24 rounded-[32px] border border-white/10 bg-slate-900/80 p-10 shadow-soft"
        >
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Pricing
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              Simple access for candidates and recruiters.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              Use the free tier to practice and recruit with core AI interview
              workflows. Scale as your team grows.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-slate-950/80 p-8 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Starter
              </p>
              <p className="mt-4 text-4xl font-semibold text-white">Free</p>
              <p className="mt-4 text-slate-300">
                Candidate practice, interview history, resume upload, and report
                access.
              </p>
            </div>
            <div className="rounded-3xl bg-gradient-to-b from-cyan-500 to-slate-700 p-8 text-center text-slate-950">
              <p className="text-sm uppercase tracking-[0.3em]">Growth</p>
              <p className="mt-4 text-4xl font-semibold">Team</p>
              <p className="mt-4">
                Recruiter dashboards, job management, candidate comparisons, and
                custom questions.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-8 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Enterprise
              </p>
              <p className="mt-4 text-4xl font-semibold text-white">Custom</p>
              <p className="mt-4 text-slate-300">
                Dedicated support, advanced reporting, and tailored interview
                plans.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

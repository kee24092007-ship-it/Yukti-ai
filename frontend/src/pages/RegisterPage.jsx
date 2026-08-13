import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export default function RegisterPage() {
  const { signUp } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    const { error: signUpError } = await signUp(email, password, role);
    if (signUpError) {
      setError(signUpError.message);
      return;
    }
    navigate("/candidate/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-slate-900/90 p-8 shadow-soft">
        <h1 className="text-3xl font-semibold">Create your account</h1>
        <p className="mt-3 text-slate-400">
          Choose candidate or recruiter access.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-6">
          {error && (
            <div className="rounded-2xl bg-red-500/20 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <label className="block text-sm text-slate-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
            />
          </div>
          <div className="space-y-4">
            <label className="block text-sm text-slate-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
            />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-300">Role</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("candidate")}
                className={`rounded-3xl border px-4 py-3 text-sm ${role === "candidate" ? "border-cyan-500 bg-cyan-500/10 text-cyan-100" : "border-slate-700 bg-slate-950 text-slate-300"}`}
              >
                Candidate
              </button>
              <button
                type="button"
                onClick={() => setRole("recruiter")}
                className={`rounded-3xl border px-4 py-3 text-sm ${role === "recruiter" ? "border-cyan-500 bg-cyan-500/10 text-cyan-100" : "border-slate-700 bg-slate-950 text-slate-300"}`}
              >
                Recruiter
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-3xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-300">
            Login
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

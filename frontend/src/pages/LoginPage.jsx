import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export default function LoginPage() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    const { error: signInError } = await signIn(email, password);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    navigate("/candidate/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-slate-900/90 p-8 shadow-soft">
        <h1 className="text-3xl font-semibold">Login to YUKTI AI</h1>
        <p className="mt-3 text-slate-400">
          Use your Supabase credentials to continue.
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
          <button
            type="submit"
            className="w-full rounded-3xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Continue
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to YUKTI AI?{" "}
          <Link to="/register" className="text-cyan-300">
            Create an account
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

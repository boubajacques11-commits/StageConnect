
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const loggedUser = await login(email, password);

      if (loggedUser.role === "student") {
        navigate("/student/dashboard");
      } else if (loggedUser.role === "company") {
        navigate("/company/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Une erreur est survenue. Vérifie ta connexion."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <BriefcaseBusiness size={25} />
          </div>
          <span className="text-2xl font-bold text-blue-950">
            Stage<span className="text-blue-600">Connect</span>
          </span>
        </Link>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-blue-950">
            Bon retour !
          </h1>
          <p className="mt-2 text-slate-500">
            Connecte-toi à ton espace personnel.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Adresse email
            </label>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-4">
              <Mail size={19} className="text-slate-400" />
              <input
                type="email"
                placeholder="exemple@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Mot de passe
            </label>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-4">
              <Lock size={19} className="text-slate-400" />
              <input
                type="password"
                placeholder="Ton mot de passe"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        <p className="mt-7 text-center text-sm text-slate-600">
          Tu n'as pas encore de compte ?
          <Link to="/register" className="ml-1 font-bold text-blue-600">
            S'inscrire
          </Link>
        </p>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-slate-500 hover:text-blue-600">
            Retour à l'accueil
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;

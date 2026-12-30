
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  GraduationCap,
  Building2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "student",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const registeredUser = await register(formData);

      if (registeredUser.role === "student") {
        navigate("/student/dashboard");
      } else if (registeredUser.role === "company") {
        navigate("/company/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Une erreur est survenue lors de l'inscription."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <Link to="/" className="mb-7 flex items-center justify-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <BriefcaseBusiness size={25} />
          </div>
          <span className="text-2xl font-bold text-blue-950">
            Stage<span className="text-blue-600">Connect</span>
          </span>
        </Link>

        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-blue-950">
            Créer un compte
          </h1>
          <p className="mt-2 text-slate-500">
            Rejoins StageConnect dès aujourd'hui.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Nom complet
            </label>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-4">
              <User size={19} className="text-slate-400" />
              <input
                type="text"
                name="fullName"
                placeholder="Ton nom complet"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Adresse email
            </label>
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-4">
              <Mail size={19} className="text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="exemple@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Type de compte
            </label>

            <div className="grid grid-cols-2 gap-3">

              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-blue-200 p-3 hover:bg-blue-50">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={formData.role === "student"}
                  onChange={handleChange}
                />
                <GraduationCap size={20} className="text-blue-600" />
                <span className="text-sm font-semibold">Étudiant</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-blue-200 p-3 hover:bg-blue-50">
                <input
                  type="radio"
                  name="role"
                  value="company"
                  checked={formData.role === "company"}
                  onChange={handleChange}
                />
                <Building2 size={20} className="text-blue-600" />
                <span className="text-sm font-semibold">Entreprise</span>
              </label>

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
                name="password"
                placeholder="Créer un mot de passe"
                minLength={8}
                value={formData.password}
                onChange={handleChange}
                required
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
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Création du compte..." : "Créer mon compte"}
          </button>

        </form>

        <p className="mt-7 text-center text-sm text-slate-600">
          Tu as déjà un compte ?
          <Link to="/login" className="ml-1 font-bold text-blue-600">
            Se connecter
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;

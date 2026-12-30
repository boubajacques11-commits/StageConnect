
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Save,
  CheckCircle,
  AlertCircle,
  Globe,
  MapPin,
  Mail,
} from "lucide-react";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: "",
    sector: "",
    city: "",
    description: "",
    website: "",
    contactEmail: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        const profile = response.data.profile || {};

        setForm({
          name: profile.name || "",
          sector: profile.sector || "",
          city: profile.city || "",
          description: profile.description || "",
          website: profile.website || "",
          contactEmail: profile.contactEmail || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Impossible de récupérer votre profil."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      await API.put("/profile", form);
      setMessage("Votre profil entreprise a été enregistré avec succès.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'enregistrement du profil."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Chargement du profil...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white px-6 py-5 shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-950">
            Stage<span className="text-blue-600">Connect</span>
          </h1>

          <Link
            to="/company/dashboard"
            className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={18} />
            Retour au tableau de bord
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">ESPACE ENTREPRISE</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Mon entreprise
          </h2>

          <p className="mt-2 text-slate-500">
            Gérez les informations et la présentation de votre entreprise.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Compte : {user?.email}
          </p>
        </div>

        {(message || error) && (
          <div
            className={`mb-6 flex items-center gap-3 rounded-xl p-4 ${
              error
                ? "bg-red-50 text-red-700"
                : "bg-green-50 text-green-700"
            }`}
          >
            {error ? (
              <AlertCircle size={20} />
            ) : (
              <CheckCircle size={20} />
            )}
            {error || message}
          </div>
        )}

        <form
          onSubmit={handleSave}
          className="rounded-2xl bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Building2 size={24} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-950">
                Informations de l'entreprise
              </h3>
              <p className="text-sm text-slate-500">
                Présentez votre organisation aux étudiants.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Nom de l'entreprise
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ex : StageConnect Entreprise"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Secteur d'activité
              </label>
              <input
                type="text"
                name="sector"
                value={form.sector}
                onChange={handleChange}
                placeholder="Ex : Technologie et informatique"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Ville
              </label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Ex : Casablanca"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                E-mail de contact
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  name="contactEmail"
                  value={form.contactEmail}
                  onChange={handleChange}
                  placeholder="contact@entreprise.com"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold text-slate-700">
                Site web
              </label>
              <div className="relative">
                <Globe
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="url"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  placeholder="https://www.entreprise.com"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block font-semibold text-slate-700">
              Présentation de l'entreprise
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Présentez votre entreprise, vos activités et vos domaines d'expertise..."
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={18} />
              {saving
                ? "Enregistrement..."
                : "Enregistrer mon profil"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Profile;

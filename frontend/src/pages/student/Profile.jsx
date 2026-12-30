
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  GraduationCap,
  Code,
  FileText,
  Upload,
  Save,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [form, setForm] = useState({
    institution: "",
    field: "",
    level: "",
    skills: "",
    description: "",
  });

  const [hasCV, setHasCV] = useState(false);
  const [cvFile, setCvFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        const profile = response.data.profile || {};

        setForm({
          institution: profile.institution || "",
          field: profile.field || "",
          level: profile.level || "",
          skills: (profile.skills || []).join(", "),
          description: profile.description || "",
        });

        setHasCV(Boolean(profile.cvPublicId));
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

  useEffect(() => {
    if (!loading && window.location.hash === "#cv") {
        document.getElementById("cv")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    }
    }, [loading]);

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
      const payload = {
        ...form,
        skills: form.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      await API.put("/profile", payload);
      setMessage("Votre profil a été enregistré avec succès.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'enregistrement du profil."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUploadCV = async (e) => {
    e.preventDefault();

    if (!cvFile) {
      setError("Veuillez sélectionner un fichier PDF.");
      return;
    }

    const data = new FormData();
    data.append("cv", cvFile);

    setUploading(true);
    setMessage("");
    setError("");

    try {
      const response = await API.post("/profile/cv", data);

      setHasCV(response.data.hasCV);
      setCvFile(null);
      setMessage("Votre CV a été envoyé avec succès.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'envoi du CV."
      );
    } finally {
      setUploading(false);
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
            to="/student/dashboard"
            className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={18} />
            Retour au tableau de bord
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">ESPACE ÉTUDIANT</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Mon profil
          </h2>
          <p className="mt-2 text-slate-500">
            Gérez vos informations personnelles et votre parcours académique.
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
            {error ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
            {error || message}
          </div>
        )}

        <form
          onSubmit={handleSave}
          className="rounded-2xl bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <UserRound size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-950">
                Informations académiques
              </h3>
              <p className="text-sm text-slate-500">
                Présentez votre parcours et vos compétences.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Établissement
              </label>
              <input
                type="text"
                name="institution"
                value={form.institution}
                onChange={handleChange}
                placeholder="Ex : Université Al Amal"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Filière
              </label>
              <input
                type="text"
                name="field"
                value={form.field}
                onChange={handleChange}
                placeholder="Ex : Informatique"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Niveau d'études
              </label>
              <input
                type="text"
                name="level"
                value={form.level}
                onChange={handleChange}
                placeholder="Ex : Licence 3"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Compétences
              </label>
              <input
                type="text"
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="JavaScript, React, Node.js..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <p className="mt-2 text-xs text-slate-400">
                Séparez les compétences par des virgules.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block font-semibold text-slate-700">
              Présentation personnelle
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Présentez votre parcours, vos objectifs et vos intérêts..."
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
              {saving ? "Enregistrement..." : "Enregistrer mon profil"}
            </button>
          </div>
        </form>

        <section
            id="cv"
            className="mt-8 rounded-2xl bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-950">Mon CV</h3>
              <p className="text-sm text-slate-500">
                Déposez votre CV au format PDF (2 Mo maximum).
              </p>
            </div>
          </div>

          <div className="mb-5 rounded-xl bg-slate-50 p-4">
            <p className="font-semibold text-slate-700">
              {hasCV ? "Un CV est déjà enregistré." : "Aucun CV enregistré."}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {hasCV
                ? "Vous pouvez envoyer un nouveau CV pour le remplacer."
                : "Sélectionnez votre CV pour compléter votre profil."}
            </p>
          </div>

          <form onSubmit={handleUploadCV}>
            <label className="mb-3 block font-semibold text-slate-700">
              Sélectionner un fichier PDF
            </label>

            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={(e) => setCvFile(e.target.files?.[0] || null)}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm"
            />

            {cvFile && (
              <p className="mt-2 text-sm text-slate-500">
                Fichier sélectionné : {cvFile.name}
              </p>
            )}

            <button
              type="submit"
              disabled={uploading}
              className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <Upload size={18} />
              {uploading ? "Envoi en cours..." : "Envoyer mon CV"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Profile;

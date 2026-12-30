
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Clock,
  CalendarDays,
  Code,
  FileText,
  Save,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import API from "../../services/api";

function CreateInternship() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    city: "",
    duration: "",
    requiredSkills: "",
    deadline: "",
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const payload = {
        ...form,
        requiredSkills: form.requiredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      await API.post("/internships", payload);

      setMessage("Votre offre a été publiée avec succès.");

      setTimeout(() => {
        navigate("/company/internships");
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de la publication de l'offre."
      );
    } finally {
      setSaving(false);
    }
  };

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
            Tableau de bord
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">ESPACE ENTREPRISE</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Publier une offre de stage
          </h2>

          <p className="mt-2 text-slate-500">
            Présentez votre opportunité et trouvez les bons candidats.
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
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <BriefcaseBusiness size={24} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-950">
                Informations du stage
              </h3>
              <p className="text-sm text-slate-500">
                Les champs marqués d'un astérisque sont obligatoires.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Titre du stage *
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Ex : Stage Développeur Web Full Stack"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Description du stage *
              </label>
              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
                />
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Décrivez les missions, les responsabilités et les objectifs du stage..."
                  className="w-full resize-none rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Ville *
                </label>
                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    placeholder="Ex : Casablanca"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Durée *
                </label>
                <div className="relative">
                  <Clock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    required
                    placeholder="Ex : 3 mois"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-slate-700">
                  Compétences requises
                </label>
                <div className="relative">
                  <Code
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    name="requiredSkills"
                    value={form.requiredSkills}
                    onChange={handleChange}
                    placeholder="JavaScript, React, Node.js, MongoDB"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Séparez les compétences par des virgules.
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-slate-700">
                  Date limite de candidature *
                </label>
                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              to="/company/internships"
              className="rounded-xl border border-slate-200 px-6 py-3 text-center font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Annuler
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? "Publication..." : "Publier l'offre"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CreateInternship;

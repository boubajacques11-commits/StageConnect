import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Clock,
  CalendarDays,
  Code,
  FileText,
  Save,
  AlertCircle,
} from "lucide-react";
import API from "../../services/api";

function EditInternship() {
  const { internshipId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    city: "",
    duration: "",
    requiredSkills: "",
    deadline: "",
    status: "active",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");


  useEffect(() => {
        const fetchInternship = async () => {
            try {
            const response = await API.get(`/internships/${internshipId}`);
            const internship = response.data.internship;

            setForm({
                title: internship.title || "",
                description: internship.description || "",
                city: internship.city || "",
                duration: internship.duration || "",
                requiredSkills: (internship.requiredSkills || []).join(", "),
                deadline: internship.deadline
                ? new Date(internship.deadline).toISOString().split("T")[0]
                : "",
                status: internship.status || "active",
            });
            } catch (err) {
            setError(
                err.response?.data?.message ||
                "Impossible de récupérer les informations de cette offre."
            );
            } finally {
            setLoading(false);
            }
        };

        fetchInternship();
    }, [internshipId]);


    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");

        try {
            const payload = {
            ...form,
            requiredSkills: form.requiredSkills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),
            };

            await API.put(`/internships/${internshipId}`, payload);

            setMessage("Offre modifiée avec succès.");

            setTimeout(() => {
            navigate("/company/internships");
            }, 1200);
        } catch (err) {
            setError(
            err.response?.data?.message ||
                "Impossible de modifier cette offre."
            );
        } finally {
            setSaving(false);
        }
    };



   return (
    <div className="min-h-screen bg-slate-50">
        <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-950">
            Stage<span className="text-blue-600">Connect</span>
        </h1>

        <Link
            to="/company/internships"
            className="flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
        >
            <ArrowLeft size={18} />
            Mes offres
        </Link>
        </header>

        <main className="mx-auto max-w-3xl px-6 py-10">
        <p className="font-semibold text-blue-600">ESPACE ENTREPRISE</p>

        <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Modifier une offre
        </h2>

        <p className="mt-2 text-slate-500">
            Modifiez les informations de votre offre de stage.
        </p>

        {loading ? (
            <p className="py-10 text-center text-slate-500">
            Chargement de l'offre...
            </p>
        ) : (
            <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6 rounded-2xl bg-white p-6 shadow-sm"
            >
            {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={18} />
                {error}
                </div>
            )}

            {message && (
                <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
                {message}
                </div>
            )}

            <div>
                <label className="mb-2 block font-semibold text-slate-700">
                Titre de l'offre
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3">
                <BriefcaseBusiness size={19} className="text-slate-400" />
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="w-full py-3 outline-none"
                    placeholder="Ex : Stage Développeur Web"
                />
                </div>
            </div>

            <div>
                <label className="mb-2 block font-semibold text-slate-700">
                Description
                </label>
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 px-3">
                <FileText size={19} className="mt-3 text-slate-400" />
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full py-3 outline-none"
                    placeholder="Décrivez les missions du stage..."
                />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                <label className="mb-2 block font-semibold text-slate-700">
                    Ville
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3">
                    <MapPin size={19} className="text-slate-400" />
                    <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="w-full py-3 outline-none"
                    placeholder="Casablanca"
                    />
                </div>
                </div>

                <div>
                <label className="mb-2 block font-semibold text-slate-700">
                    Durée
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3">
                    <Clock size={19} className="text-slate-400" />
                    <input
                    type="text"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    required
                    className="w-full py-3 outline-none"
                    placeholder="Ex : 3 mois"
                    />
                </div>
                </div>
            </div>

            <div>
                <label className="mb-2 block font-semibold text-slate-700">
                Compétences requises
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3">
                <Code size={19} className="text-slate-400" />
                <input
                    type="text"
                    name="requiredSkills"
                    value={form.requiredSkills}
                    onChange={handleChange}
                    className="w-full py-3 outline-none"
                    placeholder="React, JavaScript, Node.js"
                />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                Séparez les compétences par des virgules.
                </p>
            </div>

            <div>
                <label className="mb-2 block font-semibold text-slate-700">
                Date limite de candidature
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3">
                <CalendarDays size={19} className="text-slate-400" />
                <input
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={handleChange}
                    required
                    className="w-full py-3 outline-none"
                />
                </div>
            </div>

            <div>
                <label className="mb-2 block font-semibold text-slate-700">
                Statut de l'offre
                </label>
                <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none"
                >
                <option value="active">Active</option>
                <option value="closed">Clôturée</option>
                </select>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
                <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                <Save size={18} />
                {saving ? "Enregistrement..." : "Enregistrer les modifications"}
                </button>

                <Link
                to="/company/internships"
                className="rounded-lg bg-slate-100 px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-200"
                >
                Annuler
                </Link>
            </div>
            </form>
        )}
        </main>
    </div>
    );
}

export default EditInternship;
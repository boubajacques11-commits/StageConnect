
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Clock,
  CalendarDays,
  Building2,
  Mail,
  AlertCircle,
} from "lucide-react";
import API from "../../services/api";

function InternshipDetails() {
  const { id } = useParams();

  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [applying, setApplying] = useState(false);
  const [applicationError, setApplicationError] = useState("");
  const [applicationSuccess, setApplicationSuccess] = useState("");

  const [hasApplied, setHasApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(true);

  const handleApply = async () => {
    setApplying(true);
    setApplicationError("");
    setApplicationSuccess("");

    try {
        const response = await API.post("/applications", {
        internshipId: id,
        message: "",
        });

        setApplicationSuccess(
        response.data.message || "Votre candidature a été envoyée avec succès."
        );

        setHasApplied(true);
    } catch (err) {
        setApplicationError(
        err.response?.data?.message ||
            "Une erreur est survenue lors de l'envoi de votre candidature."
        );
    } finally {
        setApplying(false);
    }
    };

  useEffect(() => {
    const fetchInternship = async () => {
      try {
        const response = await API.get(`/internships/${id}`);
        setInternship(response.data.internship);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Impossible de récupérer les détails de cette offre."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInternship();
  }, [id]);


  useEffect(() => {
    const checkApplication = async () => {
        try {
        const response = await API.get("/applications/me");

        const alreadyApplied = (response.data.applications || []).some(
            (application) => {
            const appliedInternshipId =
                typeof application.internshipId === "object"
                ? application.internshipId?._id
                : application.internshipId;

            return String(appliedInternshipId) === String(id);
            }
        );

        setHasApplied(alreadyApplied);
        } catch (err) {
        console.error("Erreur de vérification des candidatures :", err);
        } finally {
        setCheckingApplication(false);
        }
    };

    checkApplication();
    }, [id]);

  const formatDate = (date) => {
    if (!date) return "Date indisponible";

    return new Date(date).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">
          Chargement des détails de l'offre...
        </p>
      </div>
    );
  }

  if (error || !internship) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6">
        <AlertCircle size={45} className="text-red-500" />

        <p className="mt-4 text-center text-red-600">
          {error || "Offre introuvable."}
        </p>

        <Link
          to="/student/internships"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Retour aux offres
        </Link>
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
            to="/student/internships"
            className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={18} />
            Retour aux offres
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
          <div className="mb-6 inline-flex rounded-xl bg-blue-50 p-4 text-blue-600">
            <BriefcaseBusiness size={32} />
          </div>

          <p className="font-semibold text-blue-600">
            DÉTAILS DE L'OFFRE
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            {internship.title}
          </h2>

          <p className="mt-3 flex items-center gap-2 font-semibold text-slate-600">
            <Building2 size={19} />
            {internship.companyId?.fullName || "Entreprise"}
          </p>

          <div className="mt-8 grid gap-5 border-y border-slate-100 py-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" size={22} />
              <div>
                <p className="text-sm text-slate-500">Ville</p>
                <p className="font-semibold text-blue-950">
                  {internship.city || "Non précisée"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="text-blue-600" size={22} />
              <div>
                <p className="text-sm text-slate-500">Durée</p>
                <p className="font-semibold text-blue-950">
                  {internship.duration || "Non précisée"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="text-blue-600" size={22} />
              <div>
                <p className="text-sm text-slate-500">Date limite</p>
                <p className="font-semibold text-blue-950">
                  {formatDate(internship.deadline)}
                </p>
              </div>
            </div>
          </div>

          <section className="mt-8">
            <h3 className="text-xl font-bold text-blue-950">
              Description du stage
            </h3>

            <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
              {internship.description}
            </p>
          </section>

          <section className="mt-8">
            <h3 className="text-xl font-bold text-blue-950">
              Compétences recherchées
            </h3>

            {internship.requiredSkills?.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {internship.requiredSkills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-slate-500">
                Aucune compétence précisée.
              </p>
            )}
          </section>

          <section className="mt-8 rounded-xl bg-slate-50 p-5">
            <h3 className="font-bold text-blue-950">
              Informations sur l'entreprise
            </h3>

            <p className="mt-3 flex items-center gap-2 text-slate-600">
              <Building2 size={18} />
              {internship.companyId?.fullName || "Non disponible"}
            </p>

            {internship.companyId?.email && (
              <p className="mt-2 flex items-center gap-2 text-slate-600">
                <Mail size={18} />
                {internship.companyId.email}
              </p>
            )}
          </section>


          <div className="mt-8 border-t border-slate-100 pt-8">
                {applicationError && (
                    <p className="mb-4 rounded-xl bg-red-50 p-4 text-red-700">
                    {applicationError}
                    </p>
                )}

                {applicationSuccess && (
                    <p className="mb-4 rounded-xl bg-green-50 p-4 text-green-700">
                    {applicationSuccess}
                    </p>
                )}

                <button
                    onClick={handleApply}
                    disabled={applying || checkingApplication || hasApplied}
                    className={`w-full rounded-xl px-6 py-4 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto ${
                        hasApplied
                        ? "bg-green-600"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                    >
                    {checkingApplication
                        ? "Vérification..."
                        : applying
                        ? "Envoi en cours..."
                        : hasApplied
                            ? "Vous avez déjà postulé"
                            : "Postuler à cette offre"}
                </button>
            </div>

          <div className="mt-8">
            <Link
              to="/student/internships"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-600 px-6 py-3 font-semibold text-blue-600 hover:bg-blue-50"
            >
              <ArrowLeft size={18} />
              Retour à la liste des offres
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default InternshipDetails;

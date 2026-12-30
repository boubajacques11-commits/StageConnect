
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  CalendarDays,
  MapPin,
  Clock,
  Building2,
  AlertCircle,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

import API from "../../services/api";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get("/applications/me");
        setApplications(response.data.applications || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Impossible de récupérer vos candidatures."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatus = (status) => {
    const statuses = {
      pending: {
        label: "En attente",
        style: "bg-amber-100 text-amber-700",
      },
      reviewing: {
        label: "En cours d'examen",
        style: "bg-blue-100 text-blue-700",
      },
      accepted: {
        label: "Acceptée",
        style: "bg-green-100 text-green-700",
      },
      rejected: {
        label: "Refusée",
        style: "bg-red-100 text-red-700",
      },
    };

    return statuses[status] || {
      label: "Statut inconnu",
      style: "bg-slate-100 text-slate-600",
    };
  };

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
          Chargement de vos candidatures...
        </p>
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
            Mes candidatures
          </h2>
          <p className="mt-2 text-slate-500">
            Consultez vos candidatures et suivez leur évolution.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {!error && applications.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <ClipboardList
              size={48}
              className="mx-auto text-slate-300"
            />
            <h3 className="mt-4 text-xl font-bold text-blue-950">
              Aucune candidature pour le moment
            </h3>
            <p className="mt-2 text-slate-500">
              Explorez les offres disponibles et postulez à celles qui vous intéressent.
            </p>
            <Link
              to="/student/internships"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Découvrir les offres
            </Link>
          </div>
        )}

        <div className="space-y-5">
          {applications.map((application) => {
            const internship = application.internshipId;
            const status = getStatus(application.status);

            return (
              <article
                key={application._id}
                className="rounded-2xl bg-white p-6 shadow-sm md:p-8"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <h3 className="text-xl font-bold text-blue-950">
                      {internship?.title || "Offre indisponible"}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-slate-500">
                      <Building2 size={17} />
                      {internship?.companyId?.fullName ||
                        "Entreprise indisponible"}
                    </p>
                  </div>

                  <span
                    className={`h-fit rounded-full px-4 py-2 text-sm font-semibold ${status.style}`}
                  >
                    {status.label}
                  </span>
                </div>

                {internship && (
                  <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-600">
                    <span className="flex items-center gap-2">
                      <MapPin size={17} />
                      {internship.city || "Ville non précisée"}
                    </span>

                    <span className="flex items-center gap-2">
                      <Clock size={17} />
                      {internship.duration || "Durée non précisée"}
                    </span>
                  </div>
                )}

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                  <p className="flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={17} />
                    Candidature envoyée le{" "}
                    {formatDate(application.createdAt)}
                  </p>

                  <Link
                    to={`/messages/${application._id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    <MessageCircle size={18} />
                    Contacter l'entreprise
                  </Link>
                </div>

              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Applications;

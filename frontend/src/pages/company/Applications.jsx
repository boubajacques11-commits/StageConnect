
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Users,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  MessageCircle,
} from "lucide-react";

import API from "../../services/api";

function Applications() {
  const { internshipId } = useParams();

  const [applications, setApplications] = useState([]);
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get(
          `/applications/internship/${internshipId}`
        );

        setApplications(response.data.applications || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Impossible de récupérer les candidatures."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [internshipId]);

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);

      await API.patch(`/applications/${applicationId}/status`, {
        status,
      });

      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Impossible de modifier le statut."
      );
    } finally {
      setUpdatingId(null);
    }
  };

//   const openCV = async (applicationId) => {
//     try {
//       const response = await API.get(
//         `/applications/${applicationId}/cv`
//       );

//       window.open(response.data.cvUrl, "_blank", "noopener,noreferrer");
//     } catch (err) {
//       alert(
//         err.response?.data?.message ||
//           "Impossible de consulter le CV."
//       );
//     }
//   };

  const openCV = async (applicationId) => {
  const newWindow = window.open("about:blank", "_blank");

  try {
    const response = await API.get(
      `/applications/${applicationId}/cv`
    );

    if (newWindow) {
      newWindow.location.href = response.data.cvUrl;
    } else {
      alert("Le navigateur a bloqué l'ouverture du CV. Autorisez les fenêtres pop-up.");
    }
  } catch (err) {
    if (newWindow) {
      newWindow.close();
    }

    alert(
      err.response?.data?.message ||
        "Impossible de consulter le CV."
    );
  }
};

  const getStatusLabel = (status) => {
    switch (status) {
      case "pending":
        return "En attente";
      case "reviewing":
        return "En cours d'examen";
      case "accepted":
        return "Acceptée";
      case "rejected":
        return "Refusée";
      default:
        return status;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "reviewing":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-amber-100 text-amber-700";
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

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">
            ESPACE ENTREPRISE
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Candidatures reçues
          </h2>

          <p className="mt-2 text-slate-500">
            Consultez les étudiants ayant postulé à cette offre.
          </p>
        </div>

        {loading && (
          <p className="py-10 text-center text-slate-500">
            Chargement des candidatures...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-5 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">
                Nombre de candidatures reçues
              </p>
              <p className="mt-1 text-3xl font-bold text-blue-950">
                {applications.length}
              </p>
            </div>

            {applications.length === 0 ? (
              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                <Users
                  size={42}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-4 text-xl font-bold text-blue-950">
                  Aucune candidature
                </h3>
                <p className="mt-2 text-slate-500">
                  Aucun étudiant n'a encore postulé à cette offre.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {applications.map((application) => (
                  <article
                    key={application._id}
                    className="rounded-2xl bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                      <div>
                        <h3 className="text-xl font-bold text-blue-950">
                          {application.studentId?.fullName ||
                            "Étudiant"}
                        </h3>

                        <p className="mt-2 text-slate-500">
                          {application.studentId?.email ||
                            "E-mail non disponible"}
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                          Candidature déposée le{" "}
                          {new Date(
                            application.createdAt
                          ).toLocaleDateString("fr-FR")}
                        </p>
                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          application.status
                        )}`}
                      >
                        {getStatusLabel(application.status)}
                      </span>
                    </div>

                    {application.message && (
                      <div className="mt-5 rounded-xl bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-blue-950">
                          Message de l'étudiant
                        </p>
                        <p className="mt-2 text-sm text-slate-600">
                          {application.message}
                        </p>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-3">

                      <Link
                        to={`/messages/${application._id}`}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        <MessageCircle size={17} />
                        Répondre au candidat
                      </Link>

                      <button
                        onClick={() => openCV(application._id)}
                        className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <FileText size={17} />
                        Consulter le CV
                      </button>

                      <button
                        disabled={updatingId === application._id}
                        onClick={() =>
                          updateStatus(application._id, "reviewing")
                        }
                        className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-50"
                      >
                        <Clock size={17} />
                        En examen
                      </button>

                      <button
                        disabled={updatingId === application._id}
                        onClick={() =>
                          updateStatus(application._id, "accepted")
                        }
                        className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-100 disabled:opacity-50"
                      >
                        <CheckCircle size={17} />
                        Accepter
                      </button>

                      <button
                        disabled={updatingId === application._id}
                        onClick={() =>
                          updateStatus(application._id, "rejected")
                        }
                        className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                      >
                        <XCircle size={17} />
                        Refuser
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Applications;

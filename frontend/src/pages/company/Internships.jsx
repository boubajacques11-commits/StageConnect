
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Clock,
  Users,
  Pencil,
  Trash2,
} from "lucide-react";
import API from "../../services/api";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const handleDelete = async (internshipId) => {
    const confirmed = window.confirm(
        "Voulez-vous vraiment supprimer cette offre de stage ?"
    );

    if (!confirmed) return;

    try {
        await API.delete(`/internships/${internshipId}`);

        setInternships((prev) =>
        prev.filter((internship) => internship._id !== internshipId)
        );
    } catch (err) {
        setError(
        err.response?.data?.message ||
            "Impossible de supprimer cette offre."
        );
    }
    };

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const response = await API.get("/internships/my");
        setInternships(response.data.internships || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Impossible de récupérer vos offres."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  const getStatusLabel = (status) => {
    switch (status) {
      case "active":
        return "Active";
      case "inactive":
        return "Inactive";
      case "closed":
        return "Clôturée";
      default:
        return status || "Non précisé";
    }
  };

  const getStatusStyle = (status) => {
    if (status === "active") {
      return "bg-green-100 text-green-700";
    }

    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-950">
          Stage<span className="text-blue-600">Connect</span>
        </h1>

        <Link
          to="/company/dashboard"
          className="flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
        >
          <ArrowLeft size={18} />
          Tableau de bord
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">
            ESPACE ENTREPRISE
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Mes offres de stage
          </h2>

          <p className="mt-2 text-slate-500">
            Consultez et gérez les offres publiées par votre entreprise.
          </p>
        </div>

        {loading && (
          <p className="py-10 text-center text-slate-500">
            Chargement de vos offres...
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
                Nombre total d'offres publiées
              </p>
              <p className="mt-1 text-3xl font-bold text-blue-950">
                {internships.length}
              </p>
            </div>

            {internships.length === 0 ? (
              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                <BriefcaseBusiness
                  size={42}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-4 text-xl font-bold text-blue-950">
                  Aucune offre pour le moment
                </h3>
                <p className="mt-2 text-slate-500">
                  Vous n'avez pas encore publié d'offre de stage.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {internships.map((internship) => (
                  <article
                    key={internship._id}
                    className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-blue-950">
                        {internship.title}
                      </h3>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          internship.status
                        )}`}
                      >
                        {getStatusLabel(internship.status)}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 text-sm text-slate-500">
                      <p className="flex items-center gap-2">
                        <MapPin size={17} />
                        {internship.city}
                      </p>

                      <p className="flex items-center gap-2">
                        <Clock size={17} />
                        Durée : {internship.duration}
                      </p>

                      <p>
                        Date limite :{" "}
                        {internship.deadline
                          ? new Date(internship.deadline).toLocaleDateString(
                              "fr-FR"
                            )
                          : "Non précisée"}
                      </p>


                      <p className="flex items-center gap-2 font-semibold text-blue-700">
                        <Users size={17} />
                        {internship.applicationCount} candidature(s) reçue(s)
                      </p>

                      <Link
                        to={`/company/internships/${internship._id}/applications`}
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        <Users size={17} />
                        Voir les candidatures
                      </Link>


                      <Link
                        to={`/company/internships/${internship._id}/edit`}
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                      >
                        <Pencil size={17} />
                        Modifier
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(internship._id)}
                        className="mt-4 ml-2 inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                      >
                        <Trash2 size={17} />
                        Supprimer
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

export default Internships;

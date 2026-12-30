
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  Clock,
  CalendarDays,
  ArrowLeft,
} from "lucide-react";
import API from "../../services/api";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const response = await API.get("/internships");
        setInternships(response.data.internships || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Impossible de récupérer les offres de stage."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-950">
          Stage<span className="text-blue-600">Connect</span>
        </h1>

        <Link
          to="/student/dashboard"
          className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Tableau de bord
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">
            ESPACE ÉTUDIANT
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Offres de stage
          </h2>

          <p className="mt-2 text-slate-500">
            Découvre les opportunités et trouve le stage qui te correspond.
          </p>
        </div>

        {loading && (
          <p className="py-10 text-center text-slate-500">
            Chargement des offres...
          </p>
        )}

        {error && (
          <p className="rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && internships.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <BriefcaseBusiness
              size={40}
              className="mx-auto mb-4 text-blue-500"
            />
            <h3 className="text-xl font-bold text-blue-950">
              Aucune offre disponible
            </h3>
            <p className="mt-2 text-slate-500">
              Reviens plus tard pour découvrir de nouvelles opportunités.
            </p>
          </div>
        )}

        {!loading && !error && internships.length > 0 && (
          <>
            <p className="mb-5 text-sm font-semibold text-slate-600">
              {internships.length} offre(s) disponible(s)
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {internships.map((internship) => (
               <Link
                    to={`/student/internships/${internship._id}`}
                    key={internship._id}
                    className="block rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-blue-950">
                    {internship.title}
                  </h3>

                  <p className="mt-2 font-semibold text-blue-600">
                    {internship.companyId?.fullName || "Entreprise"}
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <MapPin size={17} />
                      {internship.city}
                    </p>

                    <p className="flex items-center gap-2">
                      <Clock size={17} />
                      Durée : {internship.duration}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} />
                      Date limite :{" "}
                      {new Date(internship.deadline).toLocaleDateString("fr-FR")}
                    </p>
                  </div>

                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-500">
                    {internship.description}
                  </p>

                  {internship.requiredSkills?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {internship.requiredSkills.map((skill, index) => (
                        <span
                          key={`${skill}-${index}`}
                          className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                </Link>


              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Internships;

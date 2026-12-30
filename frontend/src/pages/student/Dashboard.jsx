import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";

import {
  UserRound,
  FileText,
  BriefcaseBusiness,
  ClipboardList,
  BarChart3,
  Bell,
  MessageCircle,
  LogOut,
} from "lucide-react";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [recommendations, setRecommendations] = useState([]);
  const [recommendationsLoading, setRecommendationsLoading] = useState(true);
  const [recommendationsError, setRecommendationsError] = useState("");

  const [unreadCount, setUnreadCount] = useState(0);
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(0);


    useEffect(() => {
        const fetchRecommendations = async () => {
        try {
            const response = await API.get("/recommendations");

            setRecommendations(response.data.recommendations || []);
        } catch (error) {
            setRecommendationsError(
            error.response?.data?.message ||
                "Impossible de charger les recommandations."
            );
        } finally {
            setRecommendationsLoading(false);
        }
        };

        fetchRecommendations();
    }, []);


    useEffect(() => {
        const fetchUnreadNotifications = async () => {
            try {
            const response = await API.get("/notifications");
            setUnreadCount(response.data.unreadCount || 0);
            } catch (error) {
            console.error(
                "Erreur chargement des notifications :",
                error
            );
            }
        };

        fetchUnreadNotifications();
    }, []);


    useEffect(() => {
        const fetchUnreadMessages = async () => {
            try {
            const response = await API.get("/messages/unread/count");
            setUnreadMessagesCount(response.data.unreadCount || 0);
            } catch (error) {
            console.error(
                "Erreur chargement des messages non lus :",
                error
            );
            }
        };

        fetchUnreadMessages();
    }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    {
        title: "Mon profil",
        description: "Consulter et modifier mes informations personnelles.",
        icon: UserRound,
        path: "/student/profile",
    },
    {
        title: "Mon CV",
        description: "Déposer et gérer mon CV PDF.",
        icon: FileText,
        path: "/student/profile#cv",
    },
    {
        title: "Offres de stage",
        description: "Découvrir les opportunités de stage.",
        icon: BriefcaseBusiness,
        path: "/student/internships",
    },


    {
    title: "Mes candidatures",
    description: "Suivre l'état de mes candidatures.",
    icon: ClipboardList,
    path: "/student/applications",
    },

    {
        title: "Mes statistiques",
        description: "Suivez l'évolution de vos candidatures.",
        icon: BarChart3,
        path: "/student/statistics",
    },

    {
        title: "Mes notifications",
        description: "Consulter les nouvelles concernant mes candidatures.",
        icon: Bell,
        path: "/student/notifications",
    },


    {
        title: "Mes messages",
        description: "Consulter les conversations avec les entreprises.",
        icon: MessageCircle,
        path: "/student/applications",
    },
   ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-950">
          Stage<span className="text-blue-600">Connect</span>
        </h1>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
        >
          <LogOut size={18} />
          Déconnexion
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10">
          <p className="font-semibold text-blue-600">
            ESPACE ÉTUDIANT
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Bonjour, {user?.fullName || "Étudiant"} !
          </h2>

          <p className="mt-2 text-slate-500">
            Bienvenue sur ton espace personnel StageConnect.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path || "#"}
                className="block rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >


                <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                        <Icon size={25} />
                    </div>

                    {item.title === "Mes notifications" && unreadCount > 0 && (
                        <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-red-600 px-2 text-xs font-bold text-white">
                        {unreadCount}
                        </span>
                    )}

                    {item.title === "Mes messages" && unreadMessagesCount > 0 && (
                        <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-red-600 px-2 text-xs font-bold text-white">
                            {unreadMessagesCount}
                        </span>
                    )}

                </div>



                <h3 className="text-lg font-bold text-blue-950">
                    {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                </p>
                </Link>
            );
          })}
                </div>

        {/* Stages recommandés */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-blue-950">
              Stages recommandés pour vous
            </h2>

            <p className="mt-2 text-slate-500">
              Des offres sélectionnées selon vos compétences.
            </p>
          </div>

          {recommendationsLoading ? (
            <p className="text-slate-500">
              Chargement des recommandations...
            </p>
          ) : recommendationsError ? (
            <p className="rounded-xl bg-red-50 p-4 text-red-600">
              {recommendationsError}
            </p>
          ) : recommendations.length === 0 ? (
            <p className="rounded-xl bg-white p-6 text-slate-500 shadow-sm">
              Aucune recommandation pour le moment. Complétez votre profil
              et ajoutez vos compétences.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((internship) => (
                <article
                  key={internship._id}
                  className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-bold text-green-700">
                      {internship.matchScore}% compatible
                    </span>

                    <BriefcaseBusiness className="text-blue-600" size={22} />
                  </div>

                  <h3 className="text-lg font-bold text-blue-950">
                    {internship.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {internship.companyId?.fullName || "Entreprise"}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    {internship.city} · {internship.duration}
                  </p>

                  <div className="mt-4">
                    <p className="mb-2 text-sm font-semibold text-slate-700">
                      Compétences correspondantes :
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {internship.matchingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/student/internships/${internship._id}`}
                    className="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Voir l'offre
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>


      </main>
    </div>
  );
}

export default Dashboard;

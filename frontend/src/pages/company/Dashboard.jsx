import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BriefcaseBusiness,
  Users,
  PlusCircle,
  Building2,
  LogOut,
  BarChart3,
  MessageCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(0);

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
        title: "Mon entreprise",
        description: "Consulter et modifier les informations de mon entreprise.",
        icon: Building2,
        path: "/company/profile",
    },
    {
        title: "Mes offres de stage",
        description: "Consulter et gérer mes offres de stage.",
        icon: BriefcaseBusiness,
        path: "/company/internships",
    },
    {
        title: "Publier une offre",
        description: "Proposer une nouvelle opportunité de stage.",
        icon: PlusCircle,
        path: "/company/internships/create",
    },
    {
        title: "Candidatures reçues",
        description: "Consulter les profils des étudiants candidats.",
        icon: Users,
        path: "/company/internships",
    },

    {
        title: "Statistiques",
        description: "Consultez les performances de vos offres et candidatures.",
        icon: BarChart3,
        path: "/company/statistics",
    },

    {
        title: "Mes messages",
        description: "Consulter les conversations avec les candidats.",
        icon: MessageCircle,
        path: "/company/internships",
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
            ESPACE ENTREPRISE
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Bonjour, {user?.fullName || "Entreprise"} !
          </h2>

          <p className="mt-2 text-slate-500">
            Bienvenue dans votre espace de gestion des stages.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.title}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
               >
                <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                        <Icon size={25} />
                    </div>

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
      </main>
    </div>
  );
}

export default Dashboard;

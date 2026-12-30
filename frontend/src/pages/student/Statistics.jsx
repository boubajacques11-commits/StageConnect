
import { useEffect, useState } from "react";
import {
  Users,
  Clock,
  Search,
  CheckCircle,
  XCircle,
  RefreshCw,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import API from "../../services/api";

const STATUS_COLORS = {
  pending: "#F59E0B",
  reviewing: "#3B82F6",
  accepted: "#10B981",
  rejected: "#EF4444",
};

const STATUS_LABELS = {
  pending: "En attente",
  reviewing: "En cours d'examen",
  accepted: "Acceptées",
  rejected: "Refusées",
};

function Statistics() {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/statistics/student");
      setStatistics(response.data.statistics);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Impossible de charger les statistiques."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, []);

  const cards = statistics
    ? [
        {
          title: "Total des candidatures",
          value: statistics.totalApplications,
          icon: Users,
          color: "bg-purple-100 text-purple-600",
        },
        {
          title: "En attente",
          value: statistics.applicationsByStatus.pending,
          icon: Clock,
          color: "bg-amber-100 text-amber-600",
        },
        {
          title: "En cours d'examen",
          value: statistics.applicationsByStatus.reviewing,
          icon: Search,
          color: "bg-blue-100 text-blue-600",
        },
        {
          title: "Acceptées",
          value: statistics.applicationsByStatus.accepted,
          icon: CheckCircle,
          color: "bg-green-100 text-green-600",
        },
        {
          title: "Refusées",
          value: statistics.applicationsByStatus.rejected,
          icon: XCircle,
          color: "bg-red-100 text-red-600",
        },
      ]
    : [];

  const chartData = statistics
    ? Object.entries(statistics.applicationsByStatus).map(
        ([status, count]) => ({
          name: STATUS_LABELS[status] || status,
          value: count,
          color: STATUS_COLORS[status] || "#9CA3AF",
        })
      )
    : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">
          Chargement des statistiques...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={fetchStatistics}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          <RefreshCw size={18} />
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Mes statistiques
            </h1>
            <p className="text-gray-500 mt-2">
              Suivez l'évolution de vos candidatures.
            </p>
          </div>

          <button
            onClick={fetchStatistics}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Actualiser
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-8">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {card.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">
                      {card.value}
                    </p>
                  </div>

                  <div className={`p-3 rounded-lg ${card.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Répartition de mes candidatures
          </h2>

          <p className="text-sm text-gray-500 mb-4">
            Visualisez vos candidatures selon leur statut.
          </p>

          {statistics.totalApplications === 0 ? (
            <p className="text-center text-gray-500 py-16">
              Vous n'avez pas encore envoyé de candidature.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={chartData.filter((item) => item.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  label
                >
                  {chartData
                    .filter((item) => item.value > 0)
                    .map((item) => (
                      <Cell
                        key={item.name}
                        fill={item.color}
                      />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default Statistics;


import { useEffect, useState } from "react";
import {
  Bell,
  CheckCheck,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import API from "../../services/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      const response = await API.get("/notifications");

      setNotifications(response.data.notifications || []);
      setUnreadCount(response.data.unreadCount || 0);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Impossible de charger les notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (notificationId) => {
    try {
      await API.patch(`/notifications/${notificationId}/read`);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification._id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      );

      setUnreadCount((previous) => Math.max(0, previous - 1));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Impossible de marquer la notification comme lue."
      );
    }
  };

  const markAllAsRead = async () => {
    try {
      await API.patch("/notifications/read-all");

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );

      setUnreadCount(0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Impossible de marquer toutes les notifications comme lues."
      );
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "accepted":
        return <CheckCircle className="text-green-600" size={24} />;

      case "rejected":
        return <XCircle className="text-red-600" size={24} />;

      case "reviewing":
        return <Clock className="text-blue-600" size={24} />;

      default:
        return <Bell className="text-gray-500" size={24} />;
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Chargement des notifications...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Mes notifications
            </h1>
            <p className="mt-1 text-gray-500">
              Suivez l'évolution de vos candidatures.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            <Bell size={17} />
            {unreadCount} non lue(s)
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {notifications.length > 0 && unreadCount > 0 && (
          <div className="mb-5 flex justify-end">
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              <CheckCheck size={18} />
              Tout marquer comme lu
            </button>
          </div>
        )}

        {notifications.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <Bell className="mx-auto mb-4 text-gray-300" size={48} />
            <h2 className="text-lg font-semibold text-gray-800">
              Aucune notification
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Tu recevras une notification lorsqu'une entreprise modifiera
              le statut de ta candidature.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification._id}
                className={`flex flex-col gap-4 rounded-xl border p-5 shadow-sm transition sm:flex-row sm:items-start ${
                  notification.isRead
                    ? "border-gray-200 bg-white"
                    : "border-blue-200 bg-blue-50"
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  {getNotificationIcon(notification.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-gray-900">
                      {notification.title}
                    </h2>

                    {!notification.isRead && (
                      <span className="rounded-full bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
                        Nouveau
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {notification.message}
                  </p>

                  <p className="mt-3 text-xs text-gray-400">
                    {new Date(notification.createdAt).toLocaleString("fr-FR")}
                  </p>
                </div>

                {!notification.isRead && (
                  <button
                    onClick={() => markAsRead(notification._id)}
                    className="shrink-0 self-start rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                  >
                    Marquer comme lu
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;

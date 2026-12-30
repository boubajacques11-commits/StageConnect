
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageCircle,
  Send,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";

function Conversation() {
  const { applicationId } = useParams();
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const response = await API.get(`/messages/${applicationId}`);
      setMessages(response.data.messages || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Impossible de récupérer les messages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();

    const interval = setInterval(fetchMessages, 5000);

    return () => clearInterval(interval);
  }, [applicationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!content.trim() || sending) return;

    try {
      setSending(true);
      setError("");

      await API.post(`/messages/${applicationId}`, {
        content: content.trim(),
      });

      setContent("");
      await fetchMessages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Impossible d'envoyer le message."
      );
    } finally {
      setSending(false);
    }
  };

    const isMyMessage = (message) => {
        const senderId = message.senderId?._id || message.senderId;
        const currentUserId = user?._id || user?.id;

        return String(senderId) === String(currentUserId);
    };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <LoaderCircle className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white px-6 py-5 shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-950">
            Stage<span className="text-blue-600">Connect</span>
          </h1>

          <Link
            to={
              user?.role === "company"
                ? "/company/dashboard"
                : "/student/applications"
            }
            className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={18} />
            Retour
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6">
          <p className="font-semibold text-blue-600">
            MESSAGERIE
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Conversation
          </h2>
          <p className="mt-2 text-slate-500">
            Échangez directement au sujet de cette candidature.
          </p>
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        <section className="flex min-h-[550px] flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <MessageCircle size={22} />
            </div>
            <div>
              <h3 className="font-bold text-blue-950">
                Discussion de candidature
              </h3>
              <p className="text-sm text-slate-500">
                Messages privés entre étudiant et entreprise
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5">
            {messages.length === 0 ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <MessageCircle size={42} className="text-slate-300" />
                <p className="mt-4 font-semibold text-slate-600">
                  Aucun message pour le moment
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Envoyez le premier message pour commencer la discussion.
                </p>
              </div>
            ) : (
              messages.map((message) => {
                const mine = isMyMessage(message);

                return (
                  <div
                    key={message._id}
                    className={`flex ${mine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
                        mine
                          ? "rounded-br-sm bg-blue-600 text-white"
                          : "rounded-bl-sm border border-slate-100 bg-white text-slate-800"
                      }`}
                    >
                      <p className="mb-1 text-xs font-semibold opacity-75">
                        {mine
                          ? "Vous"
                          : message.senderId?.fullName || "Correspondant"}
                      </p>

                      <p className="whitespace-pre-wrap break-words">
                        {message.content}
                      </p>

                      <p className="mt-2 text-right text-[11px] opacity-70">
                        {formatDate(message.createdAt)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-end gap-3 border-t border-slate-100 bg-white p-4"
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Écrivez votre message..."
              rows={2}
              maxLength={2000}
              className="min-h-[52px] flex-1 resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              disabled={!content.trim() || sending}
              className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sending ? (
                <LoaderCircle size={19} className="animate-spin" />
              ) : (
                <Send size={19} />
              )}
              <span className="hidden sm:inline">Envoyer</span>
            </button>
          </form>

          <p className="bg-white px-5 pb-4 text-xs text-slate-400">
            Maximum 2000 caractères par message.
          </p>
        </section>
      </main>
    </div>
  );
}

export default Conversation;

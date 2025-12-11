import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext"; // chemin selon ton projet
import { uploadDocument } from "../../services/ingestApi";
import { queryRag, storeDocument } from "../../services/ragApi";
import { getChatsByUser, createChat } from "../../services/chatApi";

function ChatPAI() {
  const { user, isAuthenticated, loading: authLoading } = useContext(AuthContext);
  const [question, setQuestion] = useState("");
  const [files, setFiles] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 on attend que l'auth se charge
  useEffect(() => {
    if (authLoading || !isAuthenticated) return;

    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem("accessToken"); // ou user.access_token
        const chats = await getChatsByUser(user._id, token);
        setMessages(chats);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
  }, [user, isAuthenticated, authLoading]);

  const handleSend = async () => {
  if (!question.trim() && files.length === 0) return;
  setLoading(true);

  try {
    const token = localStorage.getItem("accessToken");

    // 1️⃣ Upload fichiers classiques (optionnel)
    const uploadedFiles = [];
    for (const file of files) {
      const uploaded = await uploadDocument(file, user._id, token);
      uploadedFiles.push(uploaded);
    }

    // 2️⃣ Stocker les documents
    for (const uf of uploadedFiles) {
      await storeDocument({ document_id: uf.id, user_id: user._id }, token);
    }

    // 3️⃣ Ajouter le message utilisateur immédiatement
    const userMessage = {
      sender_id: user._id,
      receiver_id: "AI",
      content: question,
      is_ai_response: false,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // 4️⃣ Stream SSE depuis le backend
    const formData = new FormData();
    formData.append("user_id", user._id);
    formData.append("file", files[0]); // si plusieurs fichiers, adapter
    const sseUrl = `${import.meta.env.VITE_API_GATEWAY_URL}/ingest/upload/`;

    const evtSource = new EventSource(`${sseUrl}?user_id=${user._id}`); // ou utiliser fetch + SSE polyfill si besoin

    let aiMessageContent = "";

    evtSource.onmessage = (event) => {
      aiMessageContent += event.data;
      setMessages((prev) => {
        const otherMessages = prev.filter((m) => !m.is_ai_response);
        return [
          ...otherMessages,
          { sender_id: "AI", receiver_id: user._id, content: aiMessageContent, is_ai_response: true },
        ];
      });
    };

    evtSource.addEventListener("end", () => {
      evtSource.close();
      setLoading(false);
    });

    evtSource.onerror = (err) => {
      console.error("SSE error:", err);
      evtSource.close();
      setLoading(false);
    };

    // Réinitialiser formulaire
    setQuestion("");
    setFiles([]);
  } catch (err) {
    console.error(err);
    alert("Erreur lors de la communication avec l'IA");
    setLoading(false);
  }
  };


  const handleUpload = (e) => {
    setFiles([...files, ...e.target.files]);
  };

  if (authLoading) return <div>⏳ Chargement de l'utilisateur...</div>;
  if (!isAuthenticated) return <div>❌ Veuillez vous connecter pour accéder au chat.</div>;

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-72 p-6 bg-gray-200 border-r border-gray-300 flex-shrink-0">
        <h2 className="text-xl font-bold mb-4">⚙️ Configuration</h2>
        <div className="mb-4">
          <label className="block mb-1">📎 Upload Documents</label>
          <input
            type="file"
            multiple
            onChange={handleUpload}
            className="w-full p-2 border border-gray-300 rounded cursor-pointer"
          />
        </div>
        {files.length > 0 && (
          <div className="mb-4 text-sm text-gray-700">
            Fichiers uploadés:
            <ul className="list-disc ml-4">
              {Array.from(files).map((f, i) => (
                <li key={i}>{f.name}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Main chat area */}
      <main className="flex-1 p-8 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">💬 Posez votre question</h1>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Ex: Que dit le rapport ?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="flex-1 p-2 rounded border border-gray-300"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className={`px-4 py-2 rounded text-white ${
              loading ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {loading ? "⏳ Chargement..." : "🔍 Rechercher"}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 max-h-[70vh]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3 rounded shadow ${
                msg.is_ai_response ? "bg-white text-left" : "bg-gray-200 text-right"
              }`}
            >
              <strong>{msg.is_ai_response ? "IA" : "Vous"}:</strong> {msg.content}
              {msg.created_at && (
                <div className="text-xs text-gray-500">
                  {new Date(msg.created_at).toLocaleString()}
                </div>
              )}
            </div>
          ))}
          {loading && <div className="text-gray-500">⏳ IA est en train de répondre...</div>}
        </div>
      </main>
    </div>
  );
}

export default ChatPAI;

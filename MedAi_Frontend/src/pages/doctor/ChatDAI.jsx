import React, { useState } from "react";

function ChatDAI() {
  const [question, setQuestion] = useState("");
  const [files, setFiles] = useState([]);

  // Callback pour envoyer la question (façade)
  const handleSend = () => {
    // Ici tu appelleras axios.post(...) dans ton service
    console.log("Envoyer question:", question);
    setQuestion("");
  };

  // Callback pour upload de fichiers
  const handleUpload = (e) => {
    const uploaded = e.target.files;
    setFiles([...files, ...uploaded]);
    console.log("Fichiers uploadés:", uploaded);
  };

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

        <div className="mb-4 text-sm text-gray-700">
          Fichiers uploadés: {files.length}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">💬 Avez vous besoin d'Aide je serais precieux comme assistant AI</h1>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Ex: Qui est Steve Ataky ?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="flex-1 p-2 rounded border border-gray-300"
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            🔍 Rechercher
          </button>
        </div>

        {/* Historique minimal */}
        <div className="space-y-4">
          {/* Ici tu peux mapper les réponses si tu les passes en props */}
          {/* <div className="bg-white p-4 rounded shadow">Exemple de réponse</div> */}
        </div>
      </main>
    </div>
  );
}

export default ChatDAI;

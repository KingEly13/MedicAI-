import React from "react";
import { useNavigate } from "react-router-dom";

export default function ChatPageD() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Choisissez votre type de chat
      </h1>

      <div className="space-y-4 w-full max-w-sm">

        {/* Chat IA */}
        <button
          onClick={() => navigate("/doctor/chat-ai")}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg transition"
        >
          🤖 Chat avec l’IA
        </button>

        {/* Chat Docteur */}
        <button
          onClick={() => navigate("/doctor/chat-patient")}
          className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg transition"
        >
          👨‍⚕️ Chat avec un docteur
        </button>

      </div>
    </div>
  );
}

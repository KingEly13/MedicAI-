import React, { useState, useRef, useEffect } from "react";
import {
  PaperAirplaneIcon,
  PaperClipIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/solid";

const patientsMock = [
  {
    id: 1,
    name: "Patient Alpha",
    lastMessage: "Merci pour la consultation",
    avatar: "https://i.pravatar.cc/40?img=1",
    online: true,
  },
  {
    id: 2,
    name: "Patient Beta",
    lastMessage: "Je ressens toujours de la fatigue",
    avatar: "https://i.pravatar.cc/40?img=2",
    online: false,
  },
  {
    id: 3,
    name: "Patient Gamma",
    lastMessage: "RDV la semaine prochaine?",
    avatar: "https://i.pravatar.cc/40?img=3",
    online: true,
  },
];

function ChatDP() {
  const [selectedPatient, setSelectedPatient] = useState(patientsMock[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedPatient]);

  const handleSend = () => {
    if (!input.trim() && !file) return;
    const newMessage = { sender: "doctor", text: input, file };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setFile(null);

    // Réponse patient simulée
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "patient",
          text: "Merci docteur, je note vos conseils !",
          file: null,
        },
      ]);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) setFile(selectedFile);
  };

  return (
    <div className="flex h-screen bg-blue-50">
      {/* Sidebar patients */}
      <div className="w-80 border-r border-gray-300 bg-white flex flex-col">
        <div className="p-4 text-xl font-bold text-blue-900 border-b border-gray-300">
          Patients
        </div>
        <div className="flex-1 overflow-y-auto">
          {patientsMock.map((p) => (
            <div
              key={p.id}
              className={`flex items-center p-3 cursor-pointer hover:bg-blue-100 ${
                selectedPatient.id === p.id ? "bg-blue-100" : ""
              }`}
              onClick={() => {
                setSelectedPatient(p);
                setMessages([]);
              }}
            >
              <div className="relative">
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-12 h-12 rounded-full"
                />
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                    p.online ? "bg-green-400" : "bg-gray-400"
                  }`}
                />
              </div>
              <div className="ml-3 flex-1">
                <div className="font-semibold text-blue-800">{p.name}</div>
                <div className="text-sm text-gray-500 truncate">
                  {p.lastMessage}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-300 bg-blue-600 text-white">
          <div className="flex items-center gap-3">
            <img
              src={selectedPatient.avatar}
              alt={selectedPatient.name}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <div className="font-bold">{selectedPatient.name}</div>
              <div className="text-sm">
                {selectedPatient.online ? "En ligne" : "Hors ligne"}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-blue-500">
              <VideoCameraIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-blue-50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.sender === "doctor" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-xs break-words ${msg.sender === "doctor"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 rounded-bl-none shadow"
                  }`}
              >
                {msg.text && <div>{msg.text}</div>}
                {msg.file && (
                  <div className="mt-2 p-2 bg-gray-200 rounded">
                    <a
                      href={URL.createObjectURL(msg.file)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      {msg.file.name}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-3 border-t border-gray-300 bg-white flex items-center gap-2">
          <label className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <PaperClipIcon className="h-5 w-5 text-gray-600" />
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
          <textarea
            placeholder="Écrivez un message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 px-4 py-2 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            rows={1}
          />
          <button
            onClick={handleSend}
            className="p-3 bg-blue-600 rounded-full text-white hover:bg-blue-700"
          >
            <PaperAirplaneIcon className="h-5 w-5 rotate-90" />
          </button>
        </div>

        {/* File preview */}
        {file && (
          <div className="p-2 bg-gray-200 flex justify-between items-center">
            <span>{file.name}</span>
            <button
              onClick={() => setFile(null)}
              className="text-red-500 font-bold"
            >
              X
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatDP;

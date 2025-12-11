import React, { useState, useRef, useEffect } from "react";
import {
  PaperAirplaneIcon,
  PaperClipIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/solid";

const patientsMock = [
  {
    id: 1,
    name: "Dr Julius Raphaelo",
    lastMessage: "Merci pour la consultation",
    avatar: "data:image/jpeg;base64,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",
    online: true,
  },
  {
    id: 2,
    name: "Dr Osaka Lin",
    lastMessage: "Je ressens toujours de la fatigue",
    avatar: "data:image/jpeg;base64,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",
    online: false,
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
          Chat With Doctors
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

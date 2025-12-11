import React, { useEffect, useState } from "react";
import { 
  FiCalendar, 
  FiFileText, 
  FiBell, 
  FiUsers, 
  FiMessageSquare,
  FiClock,
  FiSettings, 
  FiLogOut, 
  FiChevronRight 
} from "react-icons/fi";
import { getPatientByUserId } from "../services/patientApi"; // adapter le chemin
// import { getDoctorByUserId } from "../services/doctorApi"; // si tu as un doctorApi

export default function Sidebar({ user, navigate, onLogout }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) return;

    // Selon le rôle, on récupère le patient ou le doctor
    const fetchProfile = async () => {
      try {
        if (user.role === "patient") {
          const data = await getPatientByUserId(user.user_id);
          setProfile(data);
        } else if (user.role === "doctor") {
          const data = await getDoctorByUserId(user.user_id);
          setProfile(data);
        }
      } catch (err) {
        console.error("Erreur récupération profil :", err);
      }
    };

    fetchProfile();
  }, [user]);

const menuItems = user?.role === "patient"
  ? [
      { icon: <FiCalendar size={20} />, label: "Rendez-vous", path: "/patient/PatientAppointments/:id" },
      { icon: <FiFileText size={20} />, label: "Rapports Médicaux", path: "/patient/medical-files" },
      { icon: <FiMessageSquare size={20} />, label: "ChatRoom", path: "/patient/Chat_selector" },
      { icon: <FiClock size={20} />, label: "Chat_history", path: "/patient/chat_history" },
      { icon: <FiBell size={20} />, label: "Notifications", path: "/patient/notifications" },
      { icon: <FiFileText size={20} />, label: "Profil", path: "/patient/Edit:id" },
    ]
    : [
        { icon: <FiCalendar size={20} />, label: "Rendez-vous", path: "/doctor/DoctorAppointments/:id" },
        { icon: <FiFileText size={20} />, label: "Dossiers Médicaux", path: "/doctor/Patientfile/" },
        { icon: <FiHeart size={20} />, label: "ChatRoom", path: "/doctor/new_chat" },
        { icon: <FiBell size={20} />, label: "Notifications", path: "/doctor/notifications" },
        { icon: <FiFileText size={20} />, label: "Profil", path: "/doctor/profile:id" },
      ];


  return (
    <aside className="hidden md:flex flex-col justify-between w-64 bg-white border-r shadow-md fixed top-0 left-0 bottom-0 p-5">
      
      {/* HEADER */}
      <div>
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold text-emerald-600">
            {user?.role === "patient" ? "Patient Panel" : "Doctor Panel"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {profile?.name || "Utilisateur"} {/* ← affichage du nom réel */}
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-3">
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={() => navigate(item.path)}
              className="flex items-center w-full space-x-3 p-3 rounded-lg text-gray-700 hover:bg-emerald-100 transition"
            >
              {item.icon}
              <span className="flex-1 text-left">{item.label}</span>
              <FiChevronRight size={16} className="text-gray-400" />
            </button>
          ))}
        </nav>
      </div>

      {/* LOGOUT */}
      <button
        onClick={onLogout}
        className="flex items-center justify-center space-x-2 text-red-600 hover:text-red-800 mt-4"
      >
        <FiLogOut size={20} />
        <span>Déconnexion</span>
      </button>
    </aside>
  );
}

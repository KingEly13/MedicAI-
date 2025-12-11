import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { getDoctorByUserId } from "../../../services/doctorApi";
import { FiUsers, FiCalendar, FiMessageSquare, FiActivity } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../../components/SidebarD";

function DashboardD() {
  const { user } = useContext(AuthContext);
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    getDoctorByUserId(user.user_id)
      .then((data) => {
        console.log("DOCTOR DATA:", data); // 🔥 Ajout du console.log pour inspecter
        setDoctor(data);
      })
      .catch((err) => console.error("Erreur récupération doctor :", err))
      .finally(() => setLoading(false));
  }, [user]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleNewTeleconsult = () => {
    navigate("/doctor/LiveC"); // <-- path vers ta page teleconsult
  };
  
  if (loading) return <p className="p-6 text-lg">Chargement...</p>;
  if (!doctor) return <p className="p-6 text-red-600">Impossible de charger vos infos.</p>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar 
        user={user} 
        navigate={navigate} 
        onLogout={handleLogout} 
      />

      <div className="w-64 bg-white shadow-xl p-6 hidden md:block">
        <h2 className="text-2xl font-bold text-blue-600 mb-8">Doctor Panel</h2>
        <ul className="space-y-4 text-gray-700">
          <li className="hover:text-blue-600 cursor-pointer font-semibold">Dashboard</li>
          <li className="hover:text-blue-600 cursor-pointer">Mes Patients</li>
          <li className="hover:text-blue-600 cursor-pointer">Planning</li>
          <li className="hover:text-blue-600 cursor-pointer">Teleconsultations</li>
          <li className="hover:text-blue-600 cursor-pointer">Messages</li>
          <li className="hover:text-blue-600 cursor-pointer">Profil</li>
          <li className="hover:text-red-600 cursor-pointer" onClick={handleLogout}>Déconnexion</li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-700 mb-2">
              Bonjour Dr {doctor.name} 👋
            </h1>
            <p className="text-gray-600">{doctor.specialty || "Spécialité non définie"}</p>
          </div>
          <button
            className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-2 rounded-xl shadow-md hover:bg-blue-700"
            onClick={handleNewTeleconsult}
          >
            Nouvelle Consultation
          </button>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiUsers className="text-blue-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">Patients</h3>
              <p className="text-gray-500">{doctor.patients?.length || 0} enregistrés</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiCalendar className="text-blue-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">Rendez-vous</h3>
              <p className="text-gray-500">{doctor.appointments?.length || 0} aujourd’hui</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiMessageSquare className="text-blue-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">Messages</h3>
              <p className="text-gray-500">{doctor.messages?.filter(m => !m.read).length || 0} non lus</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiActivity className="text-blue-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">Activité</h3>
              <p className="text-gray-500">{doctor.activity_status || "Stable"}</p>
            </div>
          </div>
        </div>

        {/* LISTE PATIENTS */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Patients du jour</h2>
          <div className="space-y-3">
            {doctor.patients?.length ? (
              doctor.patients.map((patient, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border">
                  <p className="font-bold">{patient.name}</p>
                  <p className="text-gray-600 text-sm">{patient.next_appointment || "Aucun RDV prévu"}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">Aucun patient enregistré</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardD;

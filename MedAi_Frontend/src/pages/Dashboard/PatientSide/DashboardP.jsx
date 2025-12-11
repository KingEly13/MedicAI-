import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { getPatientByUserId } from "../../../services/patientApi";
import { FiCalendar, FiFileText, FiHeart } from "react-icons/fi";
import Sidebar from "../../../components/sidebarP";
import { useNavigate } from "react-router-dom";

function DashboardP() {
  const { user } = useContext(AuthContext);
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    getPatientByUserId(user.user_id)
      .then((data) => setPatient(data))
      .catch((err) => console.error("Erreur récupération patient :", err))
      .finally(() => setLoading(false));
  }, [user]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleNewTeleconsult = () => {
    // Redirection vers la page de téléconsultation
    navigate("/patient/LiveC"); // <-- mets ici le path exact de ta page teleconsult
  };

  if (loading) return <p className="p-6 text-lg">Chargement...</p>;
  if (!patient) return <p className="p-6 text-red-600">Impossible de charger vos infos.</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* SIDEBAR FIXE */}
      <Sidebar 
      user={user} 
      navigate={navigate} 
      onLogout={handleLogout} 
      />

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 ml-0 md:ml-64">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          
          <div>
            <h1 className="text-3xl font-bold text-emerald-700 mb-2">
              Bonjour {patient.name} 👋
            </h1>
            <p className="text-gray-600">Bienvenue dans votre espace santé</p>
          </div>
          <button
           className="mt-4 md:mt-0 bg-emerald-600 text-white px-6 py-2 rounded-xl shadow-md hover:bg-emerald-700"
           onClick={handleNewTeleconsult}
           >
            Nouvelle Consultation
          </button>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiCalendar className="text-emerald-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">Rendez-vous</h3>
              <p className="text-gray-500">{patient.appointments?.length || 0} prévus</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiFileText className="text-emerald-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">Antecedents Médicaux</h3>
              <p className="text-gray-500">{patient.medical_history?.length || 0} fichiers</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FiHeart className="text-emerald-600 text-4xl" />
            <div>
              <h3 className="text-lg font-bold">État de Santé</h3>
              <p className="text-gray-500">{patient.health_status || "Stable"}</p>
            </div>
          </div>
        </div>

        {/* RENDEZ-VOUS */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">Prochains Rendez-vous</h2>
          <div className="space-y-3">
            {patient.appointments?.length ? (
              patient.appointments.map((appt, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border">
                  <p className="font-bold">{appt.title || "Consultation"}</p>
                  <p className="text-gray-600 text-sm">{appt.date || "Date non définie"}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">Aucun rendez-vous prévu</p>
            )}
          </div>
        </div>

        {/* DOSSIERS MÉDICAUX */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Antecedents Médicaux</h2>
          <div className="space-y-3">
            {patient.medical_history?.length ? (
              patient.medical_history.map((file, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border">
                  <p className="font-bold">{file}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">Aucun dossier médical disponible</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardP;

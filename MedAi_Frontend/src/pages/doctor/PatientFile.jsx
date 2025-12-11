import React, { useState } from "react";

// Données simulées
const mockPatients = [
  {
    id: 1,
    name: "Alice Dupont",
    lastConsult: "2025-12-01",
    reports: [
      { date: "2025-12-01", summary: "Fièvre, toux. Prescrit paracétamol et repos." },
      { date: "2025-11-20", summary: "Consultation de suivi : amélioration notable." },
    ],
  },
  {
    id: 2,
    name: "Jean Martin",
    lastConsult: "2025-12-03",
    reports: [
      { date: "2025-12-03", summary: "Maux de tête fréquents. Prescrit analyse sanguine." },
    ],
  },
  {
    id: 3,
    name: "Fatou Ndiaye",
    lastConsult: "2025-12-05",
    reports: [
      { date: "2025-12-05", summary: "Rash cutané. Crème topique prescrite." },
      { date: "2025-11-28", summary: "Suivi dermatologique : amélioration." },
    ],
  },
];

function PatientFile() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  return (
    <div className="flex flex-col h-screen max-w-6xl mx-auto p-4 bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📁 Dossiers patients - Dr. Richard</h1>
      <div className="flex flex-1 gap-6">
        {/* Liste des patients */}
        <div className="w-1/3 bg-white rounded-lg shadow p-4 overflow-y-auto h-[80vh]">
          <h2 className="text-xl font-semibold mb-4">Patients</h2>
          <ul>
            {mockPatients.map((patient) => (
              <li
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                className={`p-3 mb-2 rounded cursor-pointer hover:bg-green-100 ${
                  selectedPatient?.id === patient.id ? "bg-green-200" : ""
                }`}
              >
                <div className="font-medium">{patient.name}</div>
                <div className="text-sm text-gray-500">
                  Dernière consultation : {patient.lastConsult}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Détails du patient */}
        <div className="flex-1 bg-white rounded-lg shadow p-6 overflow-y-auto h-[80vh]">
          {selectedPatient ? (
            <>
              <h2 className="text-2xl font-bold mb-4">{selectedPatient.name}</h2>
              <h3 className="text-lg font-semibold mb-2">Rapports médicaux :</h3>
              <ul className="space-y-4">
                {selectedPatient.reports.map((report, idx) => (
                  <li key={idx} className="p-4 bg-gray-100 rounded-lg shadow-sm">
                    <div className="text-sm text-gray-500 mb-1">{report.date}</div>
                    <div className="text-gray-800">{report.summary}</div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              Sélectionnez un patient pour voir ses rapports
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientFile;

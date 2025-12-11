import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { createPatient } from "../../../services/patientApi";

function Fiche_Register_patient() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("F");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [medicalHistory, setMedicalHistory] = useState(""); // texte séparé par des virgules
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!user?.user_id) {
      setErrorMsg("Utilisateur non trouvé. Veuillez vous enregistrer d'abord.");
    }
  }, [user]);
    


  const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMsg("");

  if (!name || !age || !contact || !address || !user?.user_id) {
    setErrorMsg("Veuillez remplir tous les champs obligatoires.");
    return;
  }

  const parsedAge = parseInt(age);
  if (isNaN(parsedAge) || parsedAge < 0) {
    setErrorMsg("Veuillez entrer un âge valide.");
    return;
  }

  const medicalHistoryArray = medicalHistory
    ? medicalHistory.split(",").map((item) => item.trim())
    : [];

  const payload = {
    user_id: user.user_id   ,
    name,
    age: parsedAge,
    gender,
    contact,
    address,
    medical_history: medicalHistoryArray,
  };

  console.log("Payload envoyé :", payload); // 🔹 debug

  setLoading(true);
  try {
    await createPatient(payload);
    navigate("/PatientSide/DashboardP", { replace: true });
  } catch (err) {
    console.error(err.response?.data || err);
    setErrorMsg("❌ Impossible de créer le profil patient");
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Profil Patient
        </h1>

        {errorMsg && <p className="text-red-600 text-center mb-4">{errorMsg}</p>}

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          <div className="md:col-span-2">
            <label className="font-semibold">Nom complet</label>
            <input
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Entrer le nom complet"
              required
            />
          </div>

          <div>
            <label className="font-semibold">Âge</label>
            <input
              type="number"
              className="input"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Ex: 35"
              min="0"
              required
            />
          </div>

          <div>
            <label className="font-semibold">Genre</label>
            <select
              className="input"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="F">F</option>
              <option value="M">M</option>
              <option value="Other">Autre</option>
            </select>
          </div>

          <div>
            <label className="font-semibold">Contact</label>
            <input
              type="text"
              className="input"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+1 000 000 000"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="font-semibold">Adresse</label>
            <input
              type="text"
              className="input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ex: Québec, Canada"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="font-semibold">Historique médical (séparer par des virgules)</label>
            <textarea
              className="input h-24"
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              placeholder="Ex: diabète, hypertension"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md transform active:scale-95 transition"
            >
              {loading ? "Enregistrement..." : "Enregistrer le profil"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Fiche_Register_patient;

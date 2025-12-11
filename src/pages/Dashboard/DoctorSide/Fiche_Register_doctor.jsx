import React from "react";

function Fiche_Register_doctor() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Profil Médecin
        </h1>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="font-semibold">Nom</label>
            <input type="text" className="input" placeholder="Entrer le nom" />
          </div>

          <div>
            <label className="font-semibold">Prénom</label>
            <input type="text" className="input" placeholder="Entrer le prénom" />
          </div>

          <div>
            <label className="font-semibold">Email</label>
            <input type="email" className="input" placeholder="email@example.com" />
          </div>

          <div>
            <label className="font-semibold">Numéro de téléphone</label>
            <input type="text" className="input" placeholder="+1 000 000 000" />
          </div>

          <div className="md:col-span-2">
            <label className="font-semibold">Spécialité</label>
            <select className="input">
              <option>Médecin Généraliste</option>
              <option>Cardiologue</option>
              <option>Dermatologue</option>
              <option>Gynécologue</option>
              <option>Pédiatre</option>
              <option>Autre…</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="font-semibold">Biographie</label>
            <textarea className="input h-28" placeholder="Décrivez votre expérience…" />
          </div>

        </form>

        <div className="mt-8">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md transform active:scale-95 transition">
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
}

export default Fiche_Register_doctor;

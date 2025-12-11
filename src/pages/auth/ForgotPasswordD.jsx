import React, { useState } from "react";
//import { sendResetLink } from "../../services/authApi"; // adapte selon ton API

function ForgotPasswordD() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await sendResetLink({ email }); // appel API
      setMessage("✔️ Un lien de réinitialisation a été envoyé à votre email.");
    } catch (error) {
      setMessage("❌ Impossible d’envoyer le lien… vérifiez l’email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 px-4">

      <div className="w-[90%] max-w-md bg-white p-8 rounded-2xl shadow-xl 
                      border border-blue-100 backdrop-blur-sm">

        <h2 className="text-3xl font-bold text-center mb-4 
                       bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
          🔑 Mot de passe oublié
        </h2>

        <p className="text-center text-gray-600 text-sm mb-6">
          Entrez votre adresse email pour recevoir un lien de réinitialisation.
        </p>

        {message && (
          <p className="text-center mb-4 font-semibold 
                        text-blue-700 animate-fade-in">
            {message}
          </p>
        )}

        <form onSubmit={handleReset} className="space-y-5">

          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Adresse Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 
                         focus:ring-4 focus:ring-blue-300/50 shadow-sm transition"
              placeholder="exemple@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-700 text-white rounded-lg
                       font-semibold hover:bg-blue-800 active:scale-95 shadow-md transition"
          >
            {loading ? "Envoi..." : "Envoyer le lien"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500 text-sm">
          Vous vous souvenez du mot de passe ?{" "}
          <a href="/login" className="text-blue-600 hover:underline font-semibold">
            Se connecter
          </a>
        </p>
      </div>
    </div>
  );
}

export default ForgotPasswordD;

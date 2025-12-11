import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { registerUser } from "../../services/authApi";

const Register = () => {
  const { login } = useContext(AuthContext); // 🔹 pour stocker user et token
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await registerUser({ email, password, role });
      
      // Stocker user + token dans le contexte
      login(data); 
      console.log(data)
      // Message de succès
      setMessage("✔️ Compte créé avec succès ! Redirection...");

      // Redirection selon rôle
      if (role === "patient") {
        navigate("/fiche_registerP", { replace: true });
      } else {
        navigate("/fiche_registerD", { replace: true });
      }
    } catch (error) {
      setMessage("❌ Impossible de créer le compte : email déjà utilisé ou erreur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 px-4">

      <div className="w-[90%] max-w-md bg-white p-8 rounded-2xl shadow-xl 
                      border border-blue-100 backdrop-blur-sm">

        <h2 className="text-3xl font-bold text-center mb-6 
                       bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
          ✨ Créer un compte
        </h2>

        {message && (
          <p className="text-center font-medium mb-4 animate-fade-in">{message}</p>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Adresse Email</label>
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

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Mot de passe</label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 
                         focus:ring-4 focus:ring-blue-300/50 shadow-sm transition"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Je suis :</label>
            <select
              className="w-full px-4 py-3 rounded-lg border border-gray-300 
                         focus:ring-4 focus:ring-blue-300/50 shadow-sm transition"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="patient">🧑 Patient</option>
              <option value="doctor">👨‍⚕️ Doctor</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-700 text-white font-semibold rounded-lg
                       hover:bg-blue-800 active:scale-95 shadow-md transition"
          >
            {loading ? "Création..." : "Créer mon compte"}
          </button>

          <p className="mt-6 text-center text-gray-500 text-sm">
            Déjà un compte ?{" "}
            <a href="/login" className="text-blue-600 hover:underline font-semibold">
              Se connecter
            </a>
            <br/>
            <a href="/resetpwd" className="text-blue-600 hover:underline font-semibold">
              Mot de passe oublié
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;

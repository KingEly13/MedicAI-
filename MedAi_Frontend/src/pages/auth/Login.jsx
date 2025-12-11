import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { loginUser } from "../../services/authApi";

const Login = () => {
  const { login } = useContext(AuthContext); // 🔹 fonction login du contexte
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const data = await loginUser({ email, password });


      // Stocker user + token dans le contexte
      login(data);
      console.log(data)
      // Redirection selon rôle
      if (data.role === "patient") {
        navigate("/PatientSide/DashboardP", { replace: true });
      } else if (data.role === "doctor") {
        navigate("/DoctorSide/DashboardD", { replace: true });
      } else {
        // cas par défaut si rôle inconnu
        setErrorMsg("❌ Rôle utilisateur inconnu.");
      }

    } catch (error) {
      setErrorMsg("❌ Identifiants invalides");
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
          🔐 Connexion
        </h2>

        {errorMsg && (
          <p className="text-red-600 text-center mb-4 font-semibold animate-fade-in">
            {errorMsg}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-5">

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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-700 text-white rounded-lg
                       font-semibold hover:bg-blue-800 active:scale-95 shadow-md transition"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>

          <p className="mt-6 text-center text-gray-500 text-sm">
            Pas encore de compte ?{" "}
            <a href="/register" className="text-blue-600 hover:underline font-semibold">
              S’inscrire
            </a>
           <br/>
            <a href="/resetpwd" className="text-blue-600 hover:underline font-semibold">
              Mot de passe Oublié
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

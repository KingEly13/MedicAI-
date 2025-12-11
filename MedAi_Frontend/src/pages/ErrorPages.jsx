import { useNavigate } from "react-router-dom";

const  ErrorPages =()=> {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 text-center px-6">
      <h1 className="text-8xl font-extrabold text-blue-600 mb-4">404</h1>
      <h2 className="text-3xl font-semibold text-gray-800 mb-3">
        Oups... Page introuvable 😕
      </h2>
      <p className="text-gray-500 mb-8 max-w-md">
        Il semble que la page que vous recherchez n’existe plus ou a été déplacée.
      </p>
      <button
        onClick={() => navigate("/home")}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md"
      >
        Retour à l'accueil
      </button>
    </div>
  );
};

export default ErrorPages;


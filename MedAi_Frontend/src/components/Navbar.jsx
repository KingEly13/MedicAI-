import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";
import hamburger from "../assets/burger-menu.svg";
import close from "../assets/close-circle.svg";
import { getPatientByUserId } from "../services/patientApi";
// import { getDoctorByUserId } from "../services/doctorApi"; // si tu as ce service

export default function Navbar() {
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [scrolled, setScrolled] = useState(false);
  const [profile, setProfile] = useState(null);

  // 🔹 Récupération profil complet selon rôle
  useEffect(() => {
    if (!user) return;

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

  // 🔹 Scroll + responsive
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setShowMenu(false);
    };
    const handleScroll = () => setScrolled(window.scrollY > 10);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // 🔹 Liens dynamiques
  const menuLinks = !isAuthenticated
    ? [
        { to: "/register", label: "S’inscrire" },
        { to: "/solutions", label: "Solutions" },
        { to: "/pricing", label: "Tarifs" },
        { to: "/resources", label: "Ressources" },
        { to: "/contact", label: "Contact" },
      ]
    : [
        {
          to:
            user?.role === "patient"
              ? "/PatientSide/DashboardP  "
              : user?.role === "doctor"
              ? "/doctor/dashboard"
              : "/",
          label: `Tableau de bord (${profile?.name || "Utilisateur"})`,
        },
      ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-lg transition-all ${
        scrolled ? "bg-white/90 shadow-lg" : "bg-white/30"
      }`}
    >
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          MedicAI
        </Link>

        {/* Hamburger menu */}
        {isMobile && (
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="focus:outline-none transition-transform duration-300"
          >
            <motion.img
              src={showMenu ? close : hamburger}
              alt="menu"
              className="h-7 w-7"
              animate={{ rotate: showMenu ? 180 : 0 }}
            />
          </button>
        )}

        {/* Liens navigation */}
        <div
          className={`${
            isMobile
              ? showMenu
                ? "flex flex-col mt-4 w-full bg-white/95 rounded-xl shadow-lg p-4"
                : "hidden"
              : "flex space-x-6 items-center"
          } text-gray-700 font-medium`}
        >
          {menuLinks.map((link, i) => (
            <NavLink key={i} to={link.to} label={link.label} />
          ))}

          {isAuthenticated && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Déconnexion
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

// 🔹 NavLink animé
const NavLink = ({ to, label }) => (
  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
    <Link
      to={to}
      className="relative group px-3 py-2 text-gray-700 hover:text-blue-700 transition-colors"
    >
      {label}
      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-600 transition-all group-hover:w-full"></span>
    </Link>
  </motion.div>
);

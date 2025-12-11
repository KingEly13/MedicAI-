import { Users, FileText, BarChart3, CheckCircle2, ShieldCheck, Headphones, Video, Brain, Stethoscope, Heart, Thermometer, Clipboard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ill from "../../assets/images/Image-scaled.webp";
import avatar1 from "../../assets/images/Avatar1.jpg";
import avatar2 from "../../assets/images/Avatar2.jpg";
import avatar3 from "../../assets/images/Avatar3.jpg";

export default function HomePage() {
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById("features");
    if (featuresSection) featuresSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-blue-50 text-gray-900 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-24 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-700 text-white relative">
        <div className="md:w-1/2 space-y-6 z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Bienvenue sur <span className="text-teal-300">MedicAi</span>
          </h1>
          <p className="text-lg text-blue-100 max-w-md italic">
            Gérez vos rapports médicaux avec précision grâce à l’intelligence artificielle et la téléconsultation sécurisée.
          </p>

          <div className="flex space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
            >
              Commencer maintenant
            </button>
            <button
              onClick={scrollToFeatures}
              className="border border-white hover:bg-white hover:text-teal-600 text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              En savoir plus
            </button>
          </div>

          <div className="flex flex-wrap gap-6 mt-6">
            {[
              { label: "+500 rapports automatisés", icon: <FileText className="w-5 h-5 text-teal-300" /> },
              { label: "Analyse IA avancée", icon: <Brain className="w-5 h-5 text-teal-300" /> },
              { label: "Sécurité 100% HIPAA", icon: <ShieldCheck className="w-5 h-5 text-teal-300" /> },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                {stat.icon}
                <span className="font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center relative">
          <img src={ill} alt="Illustration médicale" className="rounded-xl shadow-2xl w-4/5 md:w-full" />
          <div className="absolute inset-0 bg-blue-900/30 rounded-xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-8 md:px-20 py-20 bg-white">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">
          Fonctionnalités principales
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <FeatureCard icon={<Stethoscope className="w-10 h-10 text-teal-600" />} title="Gestion des patients" description="Centralisez toutes les informations médicales et historiques de vos patients." />
          <FeatureCard icon={<FileText className="w-10 h-10 text-teal-600" />} title="Rapports automatisés" description="Générez automatiquement des rapports précis et conformes." />
          <FeatureCard icon={<Brain className="w-10 h-10 text-teal-600" />} title="Analyse multimodale" description="Analyse avancée de textes, images médicales et données cliniques." />
          <FeatureCard icon={<Video className="w-10 h-10 text-teal-600" />} title="Téléconsultation" description="Connectez médecins et patients en toute sécurité via vidéo." />
          <FeatureCard icon={<CheckCircle2 className="w-10 h-10 text-teal-600" />} title="Automatisation" description="Réduisez les erreurs et optimisez votre workflow médical." />
          <FeatureCard icon={<Headphones className="w-10 h-10 text-teal-600" />} title="Support dédié" description="Une équipe prête à vous assister à tout moment." />
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 px-8 md:px-20 bg-blue-50">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Ce que disent nos utilisateurs
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Dr. Martin Rodriguez", role: "Cardiologue", text: "MedicAi m'a permis de gagner un temps précieux dans la gestion des dossiers patients.", avatar: avatar1 },
            { name: "Emma Clark", role: "Patiente", text: "Avec MedicAi pas besoin d'attendre un médecin pour analyser une radiographie !", avatar: avatar2 },
            { name: "Dr. Roger Dezire", role: "Médecin généraliste", text: "La téléconsultation sécurisée a transformé la relation avec mes patients.", avatar: avatar3 },
          ].map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center text-center border-l-4 border-teal-400">
              <img src={t.avatar} alt={t.name} className="w-24 h-24 rounded-full mb-6" />
              <p className="text-gray-700 mb-3 italic">"{t.text}"</p>
              <h4 className="font-semibold text-gray-800">{t.name}</h4>
              <span className="text-sm text-gray-500">{t.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Avantages */}
      <section className="bg-white py-20 px-8 md:px-20 text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-8">
          Pourquoi choisir <span className="text-teal-600">MedicAi</span> ?
        </h3>
        <div className="flex flex-col md:flex-row justify-center gap-10">
          {[
            { text: "Gain de temps considérable", icon: CheckCircle2 },
            { text: "Sécurité et confidentialité des données", icon: ShieldCheck },
            { text: "Support client réactif", icon: Headphones },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center bg-blue-50 rounded-xl shadow-xl px-6 py-4 gap-3 hover:shadow-2xl transition">
              <item.icon className="text-teal-600 w-6 h-6" />
              <p className="font-medium text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-8 md:px-20 bg-teal-600 text-white text-center rounded-t-3xl">
        <h3 className="text-3xl font-bold mb-6">
          Prêt à automatiser vos rapports médicaux ?
        </h3>
        <p className="mb-6 text-teal-100">
          Rejoignez MedicAi et transformez la gestion médicale dès aujourd’hui.
        </p>
        <button onClick={() => navigate("/login")} className="bg-white text-teal-600 hover:bg-teal-100 font-semibold px-8 py-4 rounded-lg shadow-md transition">
          Commencer maintenant
        </button>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center bg-white/90 border border-blue-100 p-8 rounded-2xl shadow hover:shadow-lg transition hover:scale-105">
      <div className="mb-4">{icon}</div>
      <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600 text-center">{description}</p>
    </div>
  );
}
  
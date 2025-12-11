import React from "react";
import { Facebook, Linkedin, Twitter, HeartPulse, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-blue-600 via-teal-600 to-blue-700 text-white pt-20 pb-10 mt-28 overflow-hidden">

      {/* Glow identique à la Hero section */}
      <div className="absolute inset-0 bg-white/10 blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 relative z-10">

        {/* LOGO + DESCRIPTION */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <HeartPulse className="w-8 h-8 text-teal-300 drop-shadow" />
            <h3 className="text-3xl font-extrabold tracking-wide">MedicAI</h3>
          </div>

          <p className="text-blue-100 leading-relaxed text-sm">
            Plateforme moderne d’analyse médicale automatisée intégrant IA,
            rapports intelligents et téléconsultation sécurisée.
          </p>
        </div>

        {/* ENTREPRISE */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-teal-300">
            Entreprise
          </h4>
          <ul className="space-y-3 text-blue-100 text-sm">
            <li><a href="/About" className="hover:text-white transition">À propos</a></li>
            <li><a href="/careers" className="hover:text-white transition">Carrières</a></li>
            <li><a href="/FAQ" className="hover:text-white transition">FAQ</a></li>
          </ul>
        </div>

        {/* RESSOURCES */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-teal-300">
            Ressources
          </h4>
          <ul className="space-y-3 text-blue-100 text-sm">
            <li><a href="/helpcenter" className="hover:text-white transition">Centre d’aide</a></li>
            <li><a href="/ApiIntegration" className="hover:text-white transition">API & Intégrations</a></li>
            <li><a href="/documentation" className="hover:text-white transition">Documentation</a></li>
          </ul>
        </div>

        {/* CONTACT + RESEAUX */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-teal-300">
            Nous contacter
          </h4>

          <ul className="space-y-3 text-blue-100 text-sm mb-6">
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-teal-300" /> support@medicai.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-teal-300" /> Montréal, Canada
            </li>
          </ul>

          <h4 className="text-lg font-semibold mb-3 text-teal-300">
            Suivez-nous
          </h4>
          <div className="flex space-x-4">
            {[Facebook, Linkedin, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition flex items-center justify-center"
              >
                <Icon className="w-5 h-5 text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* BAS DE FOOTER */}
      <div className="border-t border-white/20 mt-12 pt-4 text-center text-sm text-blue-100 relative z-10">
        © {new Date().getFullYear()} MedicAI Inc. Tous droits réservés.
      </div>
    </footer>
  );
}

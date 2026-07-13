// src/components/rich-landing/RichLandingPage.tsx
import React from 'react';


const Footer: React.FC = () => {



  return (
        <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-emerald-400 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-2xl font-bold text-white">Hylia ERP</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                La solution ERP nouvelle génération qui simplifie la gestion de votre entreprise avec une interface moderne et intuitive.
              </p>
              <div className="flex space-x-4">
                {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                  <div key={social} className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-200 cursor-pointer">
                    <span className="text-white font-semibold text-sm">{social[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {footerSections.map((section, index) => (
              <div key={index}>
                <h4 className="font-semibold text-white mb-4 text-lg">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-200">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2024 Hylia ERP. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-primary transition-colors">Conditions</a>
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
  );
};



const footerSections = [
  {
    title: "Produit",
    links: ["Fonctionnalités", "Modules", "Tarifs", "Nouveautés", "Intégrations"]
  },
  {
    title: "Ressources",
    links: ["Documentation", "Blog", "Tutoriels", "Webinaires", "Centre d'aide"]
  },
  {
    title: "Entreprise",
    links: ["À propos", "Carrières", "Presse", "Partenaires", "Contact"]
  }
];

export default Footer;
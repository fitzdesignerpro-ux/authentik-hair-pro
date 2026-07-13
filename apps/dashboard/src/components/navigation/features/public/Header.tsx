// src/components/rich-landing/RichLandingPage.tsx
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 

  Menu,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
   <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-emerald-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-primary bg-clip-text text-transparent">
                Hylia ERP
              </span>
            </div>
            
            {/* Navigation desktop */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-primary transition-all duration-200 font-medium group">
                Fonctionnalités
                <div className="h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></div>
              </a>
              <a href="#modules" className="text-gray-700 hover:text-primary transition-all duration-200 font-medium group">
                Modules
                <div className="h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></div>
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-primary transition-all duration-200 font-medium group">
                Tarifs
                <div className="h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></div>
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-primary transition-all duration-200 font-medium group">
                Témoignages
                <div className="h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></div>
              </a>
            </div>
            
            <div className="flex items-center space-x-4">
              <button onClick={()=>{

                navigate("/login")

              }} className="hidden md:block text-gray-700 hover:text-primary font-medium transition duration-200">
                Connexion
              </button>
              <button  
               onClick={()=>{
                navigate("/entreprise-register")
               }}
              className="bg-gradient-to-r from-primary to-emerald-400 hover:from-emerald-400 hover:to-primary text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 flex items-center space-x-2 group">
                <span>Essai Gratuit</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              {/* Menu mobile */}
              <button 
                className="md:hidden text-gray-700"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
          
          {/* Menu mobile */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 bg-white/95 backdrop-blur-md rounded-xl shadow-lg">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-700 hover:text-primary font-medium py-2">Fonctionnalités</a>
                <a href="#modules" className="text-gray-700 hover:text-primary font-medium py-2">Modules</a>
                <a href="#pricing" className="text-gray-700 hover:text-primary font-medium py-2">Tarifs</a>
                <a href="#testimonials" className="text-gray-700 hover:text-primary font-medium py-2">Témoignages</a>
                <button 
                 onClick={()=>{
                  navigate("/login")
                 }}
                className="text-gray-700 hover:text-primary font-medium py-2 text-left">Connexion</button>
              </div>
            </div>
          )}
        </div>
      </nav>
  );
};



export default Header;
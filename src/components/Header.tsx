import React from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/Imagem do WhatsApp de 2025-09-16 à(s) 14.48.26_a93bf60e.jpg" 
              alt="Logo Web Rádio Boas Novas" 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h1 className="text-xl font-bold text-blue-900">Web Rádio Boas Novas</h1>
              <p className="text-xs text-gray-600 hidden sm:block">Betel Brasileiro - Junco do Seridó/PB</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-blue-900 hover:text-blue-600 transition-colors font-medium">Início</a>
            <a href="#about" className="text-blue-900 hover:text-blue-600 transition-colors font-medium">Sobre</a>
            <a href="#schedule" className="text-blue-900 hover:text-blue-600 transition-colors font-medium">Programação</a>
            <a href="#neemias" className="text-blue-900 hover:text-blue-600 transition-colors font-medium">Projeto Neemias</a>
            <a href="#contact" className="text-blue-900 hover:text-blue-600 transition-colors font-medium">Contato</a>
          </nav>

          <button 
            className="md:hidden p-2 text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3">
              <a href="#home" className="text-blue-900 hover:text-blue-600 transition-colors font-medium py-2">Início</a>
              <a href="#about" className="text-blue-900 hover:text-blue-600 transition-colors font-medium py-2">Sobre</a>
              <a href="#schedule" className="text-blue-900 hover:text-blue-600 transition-colors font-medium py-2">Programação</a>
              <a href="#neemias" className="text-blue-900 hover:text-blue-600 transition-colors font-medium py-2">Projeto Neemias</a>
              <a href="#contact" className="text-blue-900 hover:text-blue-600 transition-colors font-medium py-2">Contato</a>
            </div>
          </nav>
        )}

        {/* Mensagem de Patrocínio */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
          <p className="text-sm text-yellow-800">
            <span className="font-medium">Quer se tornar um patrocinador da Web Rádio Boas Novas?</span> Entre em contato pelo WhatsApp!
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
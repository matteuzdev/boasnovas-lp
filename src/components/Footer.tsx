import React from 'react';
import { MapPin, Phone, Instagram, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/Imagem do WhatsApp de 2025-09-16 à(s) 14.48.26_a93bf60e.jpg" 
                alt="Logo Web Rádio Boas Novas" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-bold">Web Rádio Boas Novas</h3>
                <p className="text-blue-300 text-sm">Palavra e Louvor no ar</p>
              </div>
            </div>
            <p className="text-blue-200 leading-relaxed">
              Levando fé, esperança e louvor a todos os ouvintes através de uma programação 
              cristã de qualidade, 24 horas por dia.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-blue-300" />
                <span className="text-blue-200">Junco do Seridó - PB</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-300" />
                <span className="text-blue-200">(83) 9 9660-5936</span>
              </div>
            </div>
          </div>

          {/* Redes Sociais e Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Conecte-se</h4>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <a href="https://wa.me/+5583996605936" target="_blank" rel="noopener noreferrer" className="bg-green-600 p-3 rounded-full hover:bg-green-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="https://instagram.com/beteljunco" target="_blank" rel="noopener noreferrer" className="bg-pink-700 p-3 rounded-full hover:bg-pink-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
              <div className="space-y-2">
                <a href="#home" className="block text-blue-200 hover:text-white transition-colors">Início</a>
                <a href="#about" className="block text-blue-200 hover:text-white transition-colors">Sobre</a>
                <a href="#schedule" className="block text-blue-200 hover:text-white transition-colors">Programação</a>
                <a href="#neemias" className="block text-blue-200 hover:text-white transition-colors">Projeto Neemias</a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-300">
            © 2025 Betel Brasileiro Junco do Seridó-PB. Todos os direitos reservados.
          </p>
          <p className="text-blue-400 text-sm mt-2">
            Web Rádio Boas Novas - A Voz do Evangelho na Web
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
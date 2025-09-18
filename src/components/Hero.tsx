import React, { useState } from 'react';
import { MessageCircle, Instagram, Smartphone } from 'lucide-react';

const Hero: React.FC = () => {
  const [showAppButtons, setShowAppButtons] = useState(false);

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-blue-50 to-white pt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* 1. Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-4">
            Sintonize a Web Rádio <span className="bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Boas</span><span> Novas</span>
          </h1>
          
          {/* 2. SubHeadline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8">A Voz do Evangelho na Web - 24 horas no ar</p>

          {/* 3. Player */}
          <div className="bg-white rounded-2xl shadow-xl p-4 mb-8">
            <div className="rounded-xl overflow-hidden">
              <iframe 
                src="https://player.xradios.com.br/player-web/6864" 
                frameBorder="0" 
                width="100%" 
                height="465"
                className="w-full"
                title="Web Rádio Boas Novas Player"
              ></iframe>
            </div>
          </div>

          {/* 4. CTA + botões */}
          <div className="text-center">
            <p className="text-lg text-blue-700 font-medium mb-4">
              Peça seu louvor ou oração pelo WhatsApp
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="https://wa.me/+5583996605936" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
              >
                <MessageCircle className="w-5 h-5 inline-block mr-2" />
                WhatsApp
              </a>
              <a 
                href="https://instagram.com/beteljunco" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-pink-600 text-white p-4 rounded-full hover:bg-pink-700 transition-all transform hover:scale-105 shadow-lg"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating App Download Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowAppButtons(!showAppButtons)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:scale-105"
        >
          <Smartphone className="w-6 h-6" />
        </button>

        {showAppButtons && (
          <div className="absolute bottom-16 right-0 space-y-2">
            <a 
              href="https://play.google.com/store/apps/details?id=com.xradios.app6864" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block bg-white rounded-lg shadow-lg p-2 hover:shadow-xl transition-all"
            >
              <img 
                src="https://player.xradios.com.br/app-multi-plataforma/img-instalar-app-android.png" 
                width="150" 
                height="48" 
                alt="Baixar para Android"
                className="w-full h-auto"
              />
            </a>
            <a 
              href="https://apps.apple.com/br/app/web-r%C3%A1dio-boas-novas/id6464123456" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block bg-white rounded-lg shadow-lg p-2 hover:shadow-xl transition-all"
            >
              <img 
                src="https://player.xradios.com.br/app-multi-plataforma/img-instalar-app-iphone.png" 
                width="150" 
                height="48" 
                alt="Baixar para iOS"
                className="w-full h-auto"
              />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
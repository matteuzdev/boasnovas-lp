import React from 'react';
import { Heart, Users, Radio } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Sobre Nós</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Nossa Missão</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                A Rádio Boas Novas é um projeto da <span className="font-semibold text-blue-700">Betel Brasileiro de Junco do Seridó/PB</span>, criada para levar fé, esperança e louvor a todos os ouvintes.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                Nossa programação é cuidadosamente pensada para transmitir mensagens cristãs, louvores edificantes e palavras de fé que fortalecem o coração de nossa comunidade e alcançam pessoas em todo lugar.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Heart className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Transmitindo amor e esperança</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Conectando comunidades pela fé</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Radio className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">24 horas de programação cristã</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-2xl p-8">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Betel Brasileiro</h4>
              <h5 className="text-lg font-semibold text-blue-700 mb-4">Junco do Seridó - Paraíba</h5>
              <p className="text-gray-700 leading-relaxed mb-6">
                Uma organização comprometida com a expansão do Reino de Deus através da comunicação, levando a Palavra de Deus a todos os cantos do nosso estado e além.
              </p>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h6 className="font-semibold text-blue-900 mb-3">Nossos Valores</h6>
                <ul className="space-y-2 text-gray-700">
                  <li>• Fé e compromisso com a verdade</li>
                  <li>• Amor ao próximo e à comunidade</li>
                  <li>• Excelência na comunicação cristã</li>
                  <li>• Edificação espiritual constante</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
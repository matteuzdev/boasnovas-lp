import React from 'react';
import { Instagram, Copy, Check } from 'lucide-react';

const ProjetoNeemias: React.FC = () => {
  const [copied, setCopied] = React.useState(false);
  const pixKey = 'imebbjunco@gmail.com';

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  return (
    <section id="neemias" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Projeto Neemias</h2>
            <p className="text-gray-600 text-lg">Reconstruindo sonhos, edificando vidas, glorificando a Deus</p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-500 mx-auto rounded-full mt-4"></div>
          </div>

          {/* Carrossel do Instagram */}
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">Acompanhe nosso progresso</h3>
              <div className="flex justify-center">
                <iframe 
                  src="https://www.instagram.com/beteljunco/embed" 
                  width="100%" 
                  height="480" 
                  frameBorder="0" 
                  scrolling="no" 
                  allowTransparency={true}
                  className="rounded-lg max-w-md mx-auto"
                  title="Instagram Feed - Betel Junco"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Texto do Projeto */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p className="mb-6">
                A nossa igreja está vivendo um tempo de renovo e fé. Iniciamos o <span className="font-semibold text-blue-700">Projeto Neemias</span>, um movimento de reconstrução que vai muito além de paredes de tijolos. Assim como Neemias, que reuniu o povo para restaurar os muros de Jerusalém, acreditamos que este é o momento de nos unirmos para levantar novamente a nossa casa de oração.
              </p>
              
              <p className="mb-6">
                O objetivo é simples e grandioso: arrecadar recursos para a reconstrução da nossa igreja, um espaço que não é apenas físico, mas espiritual. Aqui muitas pessoas têm encontrado refúgio, esperança e a presença de Deus. Cada parede erguida é também um testemunho vivo da graça que nos sustenta.
              </p>
              
              <p className="mb-6">
                Sabemos que não se trata apenas de obras materiais, mas de reconstruir sonhos, fortalecer a fé e edificar vidas. Cada oferta, cada gesto de contribuição, é um tijolo colocado nessa missão. E quando nos unimos em propósito, a obra de Deus avança.
              </p>
              
              <p className="mb-8">
                Por isso, convidamos você a fazer parte desta história. Ore, compartilhe e, se puder, contribua. Sua participação é essencial para que concluamos essa caminhada de fé.
              </p>

              {/* Chave PIX */}
              <div className="bg-gradient-to-r from-blue-50 to-yellow-50 rounded-xl p-6 mb-8 text-center">
                <h4 className="text-xl font-bold text-blue-900 mb-4">📌 Chave PIX para contribuições:</h4>
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <code className="bg-white px-4 py-2 rounded-lg text-blue-800 font-mono text-lg border">
                    {pixKey}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                    title="Copiar chave PIX"
                  >
                    {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
                {copied && (
                  <p className="text-green-600 font-medium">Chave PIX copiada!</p>
                )}
              </div>

              <p className="text-center text-lg font-medium text-blue-800 mb-8">
                ✨ <span className="font-bold">Projeto Neemias:</span> reconstruindo sonhos, edificando vidas, glorificando a Deus.
              </p>
            </div>
          </div>

          {/* Botão para Instagram */}
          <div className="text-center">
            <a 
              href="https://www.instagram.com/beteljunco/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-pink-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Instagram className="w-6 h-6 mr-3" />
              Conheça mais sobre nosso projeto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjetoNeemias;
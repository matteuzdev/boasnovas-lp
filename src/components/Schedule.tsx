import React from 'react';
import { Clock, Mic, Music, BookOpen, Users, Heart } from 'lucide-react';

const Schedule: React.FC = () => {
  const programs = [
    {
      time: '06:00',
      title: 'Aurora do Evangelho',
      description: 'Começando o dia com as Boas Novas - com Hianto Mateus',
      icon: <Music className="w-5 h-5" />
    },
    {
      time: '07:00 - 11:59',
      title: 'Melodias do Reino',
      description: 'AutoDJ - Hinos e louvores que proclamam as Boas Novas',
      icon: <Music className="w-5 h-5" />
    },
    {
      time: '12:00',
      title: 'Retransmissão dos Cultos',
      description: 'Cultos gravados e pregações de pastores renomados',
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      time: '13:00 - 17:59',
      title: 'Cânticos de Sião',
      description: 'AutoDJ - Adoração e louvor ao Rei dos reis',
      icon: <Music className="w-5 h-5" />
    },
    {
      time: '18:00 (Ter/Qua/Qui)',
      title: 'Nostalgia com Hianto Mateus',
      description: 'Louvores da juventude (2007-2015) - Terça, Quarta e Quinta',
      icon: <Mic className="w-5 h-5" />
    },
    {
      time: '19:00 (Seg/Sex/Sáb)',
      title: 'Nostalgia com Hianto Mateus',
      description: 'Louvores da juventude (2007-2015) - Segunda, Sexta e Sábado',
      icon: <Mic className="w-5 h-5" />
    },
    {
      time: '20:00 - 21:59',
      title: 'Proclamando as Boas Novas',
      description: 'AutoDJ - Evangelizando através das ondas',
      icon: <Music className="w-5 h-5" />
    },
    {
      time: '22:00',
      title: 'Mulheres Intercessoras',
      description: 'Com a Diaconisa Vera Lúcia - Segunda a Sábado',
      icon: <Heart className="w-5 h-5" />
    },
    {
      time: '00:10',
      title: 'Retransmissão dos Cultos',
      description: 'Cultos gravados e pregações especiais',
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      time: '01:00 - 05:59',
      title: 'Vigília dos Bem-Aventurados',
      description: 'AutoDJ - Hinos de esperança para a madrugada',
      icon: <Music className="w-5 h-5" />
    }
  ];

  const cultos = [
    {
      day: 'Terça-feira',
      time: '19:30',
      title: 'Culto de Oração',
      description: 'Momento de intercessão e comunhão',
      icon: <Heart className="w-5 h-5" />
    },
    {
      day: 'Quarta-feira',
      time: '19:30',
      title: 'Círculo de Oração',
      description: 'Unidos em oração e súplicas',
      icon: <Users className="w-5 h-5" />
    },
    {
      day: 'Quinta-feira',
      time: '19:30',
      title: 'Culto de Doutrina',
      description: 'Estudo da Palavra de Deus',
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      day: 'Domingo',
      time: '19:30',
      title: 'Culto de Louvor e Adoração',
      description: 'Santa Ceia no primeiro domingo do mês',
      icon: <Music className="w-5 h-5" />
    }
  ];

  return (
    <section id="schedule" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Programação da Web Rádio</h2>
            <p className="text-gray-600 text-lg">Confira nossa grade de programas diários</p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-500 mx-auto rounded-full mt-4"></div>
          </div>

          {/* Programação da Rádio */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">Programação da Web Rádio</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((program, index) => (
                program.time !== '23:00 - 23:59' && (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-blue-100">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600 flex-shrink-0">
                      {program.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-lg font-bold text-blue-900">{program.time}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-blue-800 mb-2">{program.title}</h3>
                      <p className="text-gray-600">{program.description}</p>
                    </div>
                  </div>
                </div>
                )
              ))}
            </div>
          </div>

          {/* Programação dos Cultos */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">Programação dos Cultos</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cultos.map((culto, index) => (
                <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-yellow-200">
                  <div className="text-center">
                    <div className="bg-yellow-100 p-3 rounded-full text-yellow-600 inline-flex mb-4">
                      {culto.icon}
                    </div>
                    <h4 className="text-lg font-bold text-blue-900 mb-2">{culto.day}</h4>
                    <div className="flex items-center justify-center space-x-2 mb-3">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-lg font-bold text-blue-800">{culto.time}</span>
                    </div>
                    <h5 className="text-lg font-semibold text-blue-800 mb-2">{culto.title}</h5>
                    <p className="text-gray-600 text-sm">{culto.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Programação 24 Horas</h3>
            <p className="text-gray-700 text-lg mb-6">
              Nossa programação combina momentos ao vivo com apresentadores, retransmissões de cultos 
              e seleção automática de louvores e pregações, garantindo conteúdo edificante 24 horas por dia.
            </p>
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Ao vivo e AutoDJ 24/7
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
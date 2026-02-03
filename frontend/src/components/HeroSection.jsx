import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { CheckCircle2, MessageCircle, Star } from 'lucide-react';

export const HeroSection = ({ onWhatsAppClick, onScrollToSpecialties }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-gray-50 opacity-70"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
      
      <div className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
              <span className="text-blue-700 text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Atendimento de Excelência
              </span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Cuidar da sua <span className="text-blue-600">saúde</span> começa com um atendimento de confiança
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Consultas e exames com profissionais qualificados em uma estrutura moderna e acolhedora. Agende sua consulta rapidamente pelo WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onWhatsAppClick}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white text-lg py-6 px-8 gap-3 transition-all duration-300 hover:scale-105 shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                Agendar pelo WhatsApp
              </Button>
              <Button 
                onClick={onScrollToSpecialties}
                size="lg"
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-lg py-6 px-8 transition-all duration-300"
              >
                Ver Especialidades
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                </div>
                <span className="text-sm text-gray-600">+500 pacientes atendidos</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
            <img 
              src="https://images.pexels.com/photos/7108324/pexels-photo-7108324.jpeg" 
              alt="Clínica MedPrime" 
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avaliação dos Pacientes</p>
                  <div className="flex gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">4.9</p>
                  <p className="text-xs text-gray-600">de 5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

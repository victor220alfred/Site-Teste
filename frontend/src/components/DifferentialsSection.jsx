import React from 'react';
import { Clock, Award, MapPin, Calendar, Heart, Users, CheckCircle2 } from 'lucide-react';
import { mockData } from '../data/mock';

export const DifferentialsSection = () => {
  const iconMap = {
    'Atendimento com Hora Marcada': Clock,
    'Profissionais Qualificados': Award,
    'Localização Acessível': MapPin,
    'Agendamento Rápido': Calendar,
    'Estrutura Moderna': Heart,
    'Atendimento Humanizado': Users
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-white/20 rounded-full">
            <span className="text-white text-sm font-semibold">Por Que Escolher a MedPrime</span>
          </div>
          <h3 className="text-4xl font-bold mb-4">
            Nossos Diferenciais
          </h3>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Compromisso com a excelência no atendimento e cuidado com sua saúde
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockData.differentials.map((diff, index) => {
            const Icon = iconMap[diff.title] || CheckCircle2;
            
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold mb-3">{diff.title}</h4>
                <p className="text-blue-100 leading-relaxed">{diff.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

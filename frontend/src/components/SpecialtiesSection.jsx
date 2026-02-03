import React from 'react';
import { Card, CardContent } from './ui/card';
import { Stethoscope, HeartPulse, Heart, Activity, Microscope } from 'lucide-react';
import { mockData } from '../data/mock';

export const SpecialtiesSection = () => {
  const iconMap = {
    'Clínica Geral': Stethoscope,
    'Cardiologia': HeartPulse,
    'Dermatologia': Heart,
    'Gastroenterologia': Activity,
    'Exames Laboratoriais': Microscope,
    'Exames de Imagem': Activity
  };

  return (
    <section id="specialties" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
            <span className="text-blue-700 text-sm font-semibold">Especialidades</span>
          </div>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            Nossas Especialidades Médicas
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Profissionais qualificados em diversas áreas da medicina para cuidar da sua saúde
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockData.specialties.map((specialty, index) => {
            const Icon = iconMap[specialty.name] || Stethoscope;
            
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-blue-200 overflow-hidden">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{specialty.name}</h4>
                  <p className="text-gray-600 leading-relaxed">{specialty.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

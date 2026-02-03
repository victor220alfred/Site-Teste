import React from 'react';
import { Clock, Award, MapPin, Calendar, Heart, Users } from 'lucide-react';
import { mockData } from '../data/mock';

export const DifferentialsSection = () => {
  const diffs = mockData.differentials;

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
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3">{diffs[0].title}</h4>
            <p className="text-blue-100 leading-relaxed">{diffs[0].description}</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
              <Award className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3">{diffs[1].title}</h4>
            <p className="text-blue-100 leading-relaxed">{diffs[1].description}</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3">{diffs[2].title}</h4>
            <p className="text-blue-100 leading-relaxed">{diffs[2].description}</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
              <Calendar className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3">{diffs[3].title}</h4>
            <p className="text-blue-100 leading-relaxed">{diffs[3].description}</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
              <Heart className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3">{diffs[4].title}</h4>
            <p className="text-blue-100 leading-relaxed">{diffs[4].description}</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3">{diffs[5].title}</h4>
            <p className="text-blue-100 leading-relaxed">{diffs[5].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

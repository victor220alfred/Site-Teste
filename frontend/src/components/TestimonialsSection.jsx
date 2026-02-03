import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star } from 'lucide-react';
import { mockData } from '../data/mock';

export const TestimonialsSection = () => {
  const tests = mockData.testimonials;
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
            <span className="text-blue-700 text-sm font-semibold">Depoimentos</span>
          </div>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            O Que Nossos Pacientes Dizem
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experiências reais de quem confia na Clínica MedPrime
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{tests[0].comment}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {tests[0].name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{tests[0].name}</p>
                  <p className="text-sm text-gray-600">{tests[0].specialty}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{tests[1].comment}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {tests[1].name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{tests[1].name}</p>
                  <p className="text-sm text-gray-600">{tests[1].specialty}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{tests[2].comment}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {tests[2].name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{tests[2].name}</p>
                  <p className="text-sm text-gray-600">{tests[2].specialty}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

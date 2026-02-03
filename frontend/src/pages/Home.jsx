import React from 'react';
import { Button } from '../components/ui/button';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Heart,
  MessageCircle
} from 'lucide-react';
import { mockData } from '../data/mock';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SpecialtiesSection } from '../components/SpecialtiesSection';
import { DifferentialsSection } from '../components/DifferentialsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';

const Home = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${mockData.contact.whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de agendar uma consulta na Clínica MedPrime.`, '_blank');
  };

  const scrollToSpecialties = () => {
    document.getElementById('specialties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Clínica MedPrime</h1>
                <p className="text-xs text-gray-600">Saúde e Confiança</p>
              </div>
            </div>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 text-white gap-2 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Agendar Consulta</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection 
        onWhatsAppClick={handleWhatsAppClick}
        onScrollToSpecialties={scrollToSpecialties}
      />

      {/* About Section */}
      <AboutSection />

      {/* Specialties Section */}
      <SpecialtiesSection />

      {/* Differentials Section */}
      <DifferentialsSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto para cuidar da sua saúde?
          </h3>
          <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
            Agende sua consulta agora mesmo pelo WhatsApp e seja atendido por profissionais de excelência
          </p>
          <Button 
            onClick={handleWhatsAppClick}
            size="lg"
            className="bg-white text-green-700 hover:bg-gray-100 text-xl py-8 px-12 gap-3 transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            <MessageCircle className="w-6 h-6" />
            Fale Agora pelo WhatsApp
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
                <span className="text-blue-700 text-sm font-semibold">Contato</span>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                Visite Nossa Clínica
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                Estamos localizados em Manaus - AM, com fácil acesso e estacionamento disponível.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Endereço</h4>
                    <p className="text-gray-600">{mockData.contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">WhatsApp</h4>
                    <p className="text-gray-600">{mockData.contact.whatsapp}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Horário de Funcionamento</h4>
                    <p className="text-gray-600">{mockData.contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0733974834347!2d-60.02445072496558!3d-3.090194296946774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c1bc8b37647cf%3A0x2a0f9c48e3f0d7a0!2sAv.%20Djalma%20Batista%2C%201661%20-%20Chapada%2C%20Manaus%20-%20AM!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Clínica MedPrime"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-2xl font-bold">Clínica MedPrime</h4>
            </div>
            <p className="text-gray-400 mb-6">Saúde e Confiança - Manaus, AM</p>
            <p className="text-sm text-gray-500">
              © 2024 Clínica MedPrime. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 w-16 h-16 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-50 animate-pulse"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </button>
    </div>
  );
};

export default Home;

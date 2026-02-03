import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Heart, 
  Users, 
  Award, 
  Calendar, 
  Stethoscope,
  Activity,
  Microscope,
  HeartPulse,
  Star,
  CheckCircle2,
  MessageCircle
} from 'lucide-react';
import { mockData } from '../data/mock';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
                  onClick={handleWhatsAppClick}
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white text-lg py-6 px-8 gap-3 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  Agendar pelo WhatsApp
                </Button>
                <Button 
                  onClick={scrollToSpecialties}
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
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                    ))}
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
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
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

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsc3xlbnwwfHx8fDE3NzAxNDQ3NDd8MA&ixlib=rb-4.1.0&q=85" 
                alt="Equipe Médica" 
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-2xl p-8 shadow-2xl">
                <p className="text-5xl font-bold mb-2">10+</p>
                <p className="text-sm">Anos de experiência</p>
              </div>
            </div>
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
                <span className="text-blue-700 text-sm font-semibold">Sobre Nós</span>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                {mockData.about.title}
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {mockData.about.description}
              </p>
              <div className="grid grid-cols-2 gap-6">
                {mockData.about.values.map((value, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{value.title}</h4>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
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
              const icons = {
                'Clínica Geral': Stethoscope,
                'Cardiologia': HeartPulse,
                'Dermatologia': Heart,
                'Gastroenterologia': Activity,
                'Exames Laboratoriais': Microscope,
                'Exames de Imagem': Activity
              };
              const Icon = icons[specialty.name] || Stethoscope;
              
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

      {/* Differentials Section */}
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
              const icons = {
                'Atendimento com Hora Marcada': Clock,
                'Profissionais Qualificados': Award,
                'Localização Acessível': MapPin,
                'Agendamento Rápido': Calendar,
                'Estrutura Moderna': Heart,
                'Atendimento Humanizado': Users
              };
              const Icon = icons[diff.title] || CheckCircle2;
              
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

      {/* Testimonials Section */}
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
            {mockData.testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.comment}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.specialty}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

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

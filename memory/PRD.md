# PRD - Clínica MedPrime - Site Institucional

## Problema Original
Criar um site profissional, moderno e confiável para uma clínica médica fictícia chamada "Clínica MedPrime", localizada em Manaus – AM, focado em gerar confiança, facilitar o agendamento de consultas e atrair novos pacientes.

## Arquitetura
- **Frontend**: React + Tailwind CSS + Shadcn UI Components
- **Status**: Frontend completo com mock data
- **Backend**: Não implementado (apenas frontend institucional)

## Informações da Clínica
- **Nome**: Clínica MedPrime
- **Localização**: Av. Djalma Batista, 1661 - Chapada, Manaus - AM
- **WhatsApp**: +55 92 99123-4567 (fictício para demonstração)
- **Horário**: Segunda a Sexta: 8h às 18h | Sábado: 8h às 12h

## Implementado (Fase 1 - Frontend)

### Componentes Criados
1. **Header Fixo** (`/app/frontend/src/pages/Home.jsx`)
   - Logo e nome da clínica
   - Botão de agendamento WhatsApp

2. **Hero Section** (`/app/frontend/src/components/HeroSection.jsx`)
   - Título impactante com call-to-action
   - Imagem profissional de clínica moderna
   - Card de avaliação (4.9/5.0)
   - Botões: "Agendar pelo WhatsApp" e "Ver Especialidades"
   - Contador de pacientes atendidos

3. **About Section** (`/app/frontend/src/components/AboutSection.jsx`)
   - Imagem da equipe médica
   - Texto institucional
   - 4 valores principais (grid 2x2)
   - Badge "10+ anos de experiência"

4. **Specialties Section** (`/app/frontend/src/components/SpecialtiesSection.jsx`)
   - 6 especialidades médicas em grid 3x2:
     * Clínica Geral
     * Cardiologia
     * Dermatologia
     * Gastroenterologia
     * Exames Laboratoriais
     * Exames de Imagem

5. **Differentials Section** (`/app/frontend/src/components/DifferentialsSection.jsx`)
   - Seção com gradiente azul
   - 6 diferenciais em grid 3x2
   - Ícones personalizados para cada diferencial

6. **Testimonials Section** (`/app/frontend/src/components/TestimonialsSection.jsx`)
   - 3 depoimentos de pacientes
   - Avaliação 5 estrelas
   - Cards com hover effect

7. **CTA Section** (Call-to-Action)
   - Fundo verde (WhatsApp themed)
   - Chamada forte para agendamento
   - Botão grande de WhatsApp

8. **Contact Section**
   - Informações de contato (endereço, telefone, horário)
   - Google Maps integrado
   - Cards informativos com ícones

9. **Footer**
   - Logo e informações da clínica
   - Copyright

10. **WhatsApp Flutuante**
    - Botão fixo no canto inferior direito
    - Animação pulse
    - Link direto para WhatsApp

### Dados Mock (`/app/frontend/src/data/mock.js`)
- Informações de contato
- Seção sobre
- 6 especialidades
- 6 diferenciais
- 3 depoimentos

### Design
- Cores principais: Azul (#3B82F6, #2563EB), Verde (#16A34A - WhatsApp), Branco, Cinza
- Tipografia: Inter font family
- Animações suaves em hover
- Totalmente responsivo (mobile-first)
- Gradientes sutis para profundidade
- Shadows e blur effects modernos

## Próximas Fases (Backlog)

### P0 - Melhorias de Design
- [ ] Adicionar mais microanimações (scroll reveal)
- [ ] Otimizar para SEO (meta tags)
- [ ] Adicionar favicon personalizado

### P1 - Funcionalidades Backend (Futuro)
- [ ] Sistema de agendamento online
- [ ] Painel administrativo
- [ ] Integração com WhatsApp Business API
- [ ] Sistema de gestão de pacientes

### P2 - Expansões
- [ ] Blog médico
- [ ] Portal do paciente
- [ ] Telemedicina
- [ ] Sistema de prontuário eletrônico

## Notas Técnicas
- Todas as imagens são de alta qualidade (Unsplash/Pexels)
- Componentes Shadcn UI utilizados: Button, Card, CardContent
- Ícones: Lucide React
- Scroll suave implementado
- WhatsApp link com mensagem pré-preenchida

## Data de Implementação
- **Início**: 03/02/2026
- **Fase 1 Concluída**: 03/02/2026


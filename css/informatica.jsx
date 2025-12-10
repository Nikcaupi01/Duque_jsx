import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Settings, HardDrive, Package, Zap, Cpu, MonitorSmartphone, ArrowRight } from 'lucide-react';
import { servicosInformatica } from '../mock';

const iconMap = {
  Settings,
  HardDrive,
  Package,
  Zap,
  Cpu,
  MonitorSmartphone
};

const Informatica = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Serviços de Informática</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Manutenção, formatação e suporte técnico especializado para manter seus equipamentos sempre funcionando.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicosInformatica.map((servico) => {
            const Icon = iconMap[servico.icon];
            return (
              <Card key={servico.id} className="border-2 hover:border-gray-900 transition-all duration-300 hover:shadow-xl group">
                <CardHeader>
                  <div className="bg-gray-100 text-gray-900 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <CardTitle className="text-xl">{servico.nome}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{servico.descricao}</p>
                </CardContent>
                <CardFooter>
                  <Link to="/contato" className="w-full">
                    <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white">
                      Agendar Atendimento
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Por que escolher nossos serviços?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Atendimento Rápido</h3>
              <p className="text-gray-600 leading-relaxed">
                Atendemos de segunda a domingo, das 9h às 17h, com suporte remoto disponível.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Técnicos Especializados</h3>
              <p className="text-gray-600 leading-relaxed">
                Profissionais qualificados com anos de experiência em manutenção de computadores.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MonitorSmartphone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Suporte Remoto</h3>
              <p className="text-gray-600 leading-relaxed">
                Atendimento remoto via WhatsApp para problemas urgentes que podem ser resolvidos online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-none text-white">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Seu computador está lento ou com problemas?</h2>
            <p className="text-gray-300 text-lg mb-8">
              Agende um atendimento ou fale conosco via WhatsApp para suporte imediato.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contato">
                <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 w-full sm:w-auto">
                  Agendar Atendimento
                </Button>
              </Link>
              <a href="https://wa.me/5592988610142" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 w-full sm:w-auto">
                  WhatsApp
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Informatica;
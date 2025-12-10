import React from 'react';
import { portfolioImages } from '../mock';
import { Card } from '../components/ui/card';

const Portfolio = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Nosso Portfólio</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Confira alguns dos trabalhos que já realizamos. Qualidade e criatividade em cada projeto!
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioImages.map((item) => (
            <Card key={item.id} className="overflow-hidden border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm text-blue-600 font-medium mt-1">Serviços Gráficos</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Gostou do que viu?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Entre em contato e faça seu orçamento personalizado. Transforme suas ideias em realidade!
          </p>
          <a href="https://wa.me/5592988610142" target="_blank" rel="noopener noreferrer">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors">
              Fale Conosco no WhatsApp
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
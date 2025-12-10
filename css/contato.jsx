import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { MapPin, Clock, Phone, Instagram, Mail, Printer, Monitor } from 'lucide-react';
import { contatoInfo } from '../mock';
import { useToast } from '../hooks/use-toast';

const Contato = () => {
  const { toast } = useToast();
  const [graficaForm, setGraficaForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    produto: '',
    quantidade: '',
    mensagem: ''
  });

  const [informaticaForm, setInformaticaForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    servico: '',
    data: '',
    horario: '',
    descricao: ''
  });

  const handleGraficaSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    console.log('Orçamento Gráfica:', graficaForm);
    toast({
      title: "Orçamento enviado!",
      description: "Entraremos em contato em breve."
    });
    setGraficaForm({
      nome: '',
      email: '',
      telefone: '',
      produto: '',
      quantidade: '',
      mensagem: ''
    });
  };

  const handleInformaticaSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    console.log('Agendamento Informática:', informaticaForm);
    toast({
      title: "Agendamento realizado!",
      description: "Confirmaremos seu horário em breve."
    });
    setInformaticaForm({
      nome: '',
      email: '',
      telefone: '',
      servico: '',
      data: '',
      horario: '',
      descricao: ''
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Entre em Contato</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Estamos prontos para atender você! Solicite seu orçamento ou agende um atendimento.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <a
                  href={`https://wa.me/55${contatoInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 text-gray-700 hover:text-blue-600 transition-colors group"
                >
                  <Phone className="w-5 h-5 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-medium">Telefone</p>
                    <p className="text-sm">{contatoInfo.whatsapp}</p>
                  </div>
                </a>

                <div className="flex items-start space-x-3 text-gray-700">
                  <Mail className="w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium">E-mail</p>
                    <p className="text-sm">{contatoInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-gray-700">
                  <MapPin className="w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium">Endereço</p>
                    <p className="text-sm">{contatoInfo.endereco}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-gray-700">
                  <Clock className="w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium">Horário</p>
                    <p className="text-sm">{contatoInfo.horario}</p>
                  </div>
                </div>

                <a
                  href={`https://instagram.com/${contatoInfo.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 text-gray-700 hover:text-pink-600 transition-colors group"
                >
                  <Instagram className="w-5 h-5 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-medium">Instagram</p>
                    <p className="text-sm">{contatoInfo.instagram}</p>
                  </div>
                </a>
              </CardContent>
            </Card>

            <Card className="border-2 bg-blue-50">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Atendimento presencial:</strong><br />
                  Visite-nos no Mini Shopping Compensa, Box 28
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Forms */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="grafica" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="grafica" className="text-base">
                  <Printer className="w-4 h-4 mr-2" />
                  Orçamento Gráfica
                </TabsTrigger>
                <TabsTrigger value="informatica" className="text-base">
                  <Monitor className="w-4 h-4 mr-2" />
                  Agendar Informática
                </TabsTrigger>
              </TabsList>

              {/* Gráfica Form */}
              <TabsContent value="grafica">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle>Solicitar Orçamento - Serviços Gráficos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleGraficaSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="g-nome">Nome Completo *</Label>
                          <Input
                            id="g-nome"
                            required
                            value={graficaForm.nome}
                            onChange={(e) => setGraficaForm({ ...graficaForm, nome: e.target.value })}
                            placeholder="Seu nome"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="g-email">E-mail *</Label>
                          <Input
                            id="g-email"
                            type="email"
                            required
                            value={graficaForm.email}
                            onChange={(e) => setGraficaForm({ ...graficaForm, email: e.target.value })}
                            placeholder="seu@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="g-telefone">Telefone *</Label>
                          <Input
                            id="g-telefone"
                            required
                            value={graficaForm.telefone}
                            onChange={(e) => setGraficaForm({ ...graficaForm, telefone: e.target.value })}
                            placeholder="(00) 0 0000-0000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="g-produto">Produto *</Label>
                          <Input
                            id="g-produto"
                            required
                            value={graficaForm.produto}
                            onChange={(e) => setGraficaForm({ ...graficaForm, produto: e.target.value })}
                            placeholder="Ex: Cartões de visita"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="g-quantidade">Quantidade</Label>
                        <Input
                          id="g-quantidade"
                          value={graficaForm.quantidade}
                          onChange={(e) => setGraficaForm({ ...graficaForm, quantidade: e.target.value })}
                          placeholder="Ex: 500 unidades"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="g-mensagem">Mensagem</Label>
                        <Textarea
                          id="g-mensagem"
                          value={graficaForm.mensagem}
                          onChange={(e) => setGraficaForm({ ...graficaForm, mensagem: e.target.value })}
                          placeholder="Descreva mais detalhes sobre o que você precisa..."
                          rows={5}
                        />
                      </div>

                      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" size="lg">
                        Enviar Orçamento
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Informática Form */}
              <TabsContent value="informatica">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle>Agendar Atendimento - Informática</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleInformaticaSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="i-nome">Nome Completo *</Label>
                          <Input
                            id="i-nome"
                            required
                            value={informaticaForm.nome}
                            onChange={(e) => setInformaticaForm({ ...informaticaForm, nome: e.target.value })}
                            placeholder="Seu nome"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="i-email">E-mail *</Label>
                          <Input
                            id="i-email"
                            type="email"
                            required
                            value={informaticaForm.email}
                            onChange={(e) => setInformaticaForm({ ...informaticaForm, email: e.target.value })}
                            placeholder="seu@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="i-telefone">Telefone *</Label>
                          <Input
                            id="i-telefone"
                            required
                            value={informaticaForm.telefone}
                            onChange={(e) => setInformaticaForm({ ...informaticaForm, telefone: e.target.value })}
                            placeholder="(00) 0 0000-0000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="i-servico">Serviço *</Label>
                          <Input
                            id="i-servico"
                            required
                            value={informaticaForm.servico}
                            onChange={(e) => setInformaticaForm({ ...informaticaForm, servico: e.target.value })}
                            placeholder="Ex: Formatação"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="i-data">Data Preferencial</Label>
                          <Input
                            id="i-data"
                            type="date"
                            value={informaticaForm.data}
                            onChange={(e) => setInformaticaForm({ ...informaticaForm, data: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="i-horario">Horário Preferencial</Label>
                          <Input
                            id="i-horario"
                            type="time"
                            value={informaticaForm.horario}
                            onChange={(e) => setInformaticaForm({ ...informaticaForm, horario: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="i-descricao">Descrição do Problema</Label>
                        <Textarea
                          id="i-descricao"
                          value={informaticaForm.descricao}
                          onChange={(e) => setInformaticaForm({ ...informaticaForm, descricao: e.target.value })}
                          placeholder="Descreva o problema ou serviço que precisa..."
                          rows={5}
                        />
                      </div>

                      <Button type="submit" className="w-full bg-gray-900 hover:bg-gray-800 text-white" size="lg">
                        Agendar Atendimento
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;
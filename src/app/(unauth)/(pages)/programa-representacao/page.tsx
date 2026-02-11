import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Building, CheckCircle, Handshake, Shield, Target, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';
import lxtec from '@/public/lxtec.webp';

type colors = 'blue' | 'green';
export type PartnershipModality = {
  id: number;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: colors;
  partnerResponsibilities: string[];
  lxtecResponsibilities: string[];
  idealFor: string;
  benefits: string[];
};

const partnershipModalities: PartnershipModality[] = [
  {
    id: 1,
    title: 'Representação de Vendas e Serviços',
    subtitle: 'Modelo Completo de Parceria',
    icon: Users,
    color: 'blue',
    partnerResponsibilities: [
      'Processo comercial completo (prospecção ao fechamento)',
      'Suporte de primeiro nível aos clientes',
      'Gestão do relacionamento com cliente final',
      'Resolução de dúvidas e necessidades diárias',
    ],
    lxtecResponsibilities: [
      'Qualidade e manutenção contínua dos sistemas',
      'Atualizações tecnológicas regulares',
      'Suporte para casos complexos e bugs',
      'Desenvolvimento de novas versões',
    ],
    idealFor:
      'Empresas que já possuem estrutura de suporte técnico e desejam agregar valor ao portfólio com serviço completo e integrado',
    benefits: [
      'Maior margem de lucro',
      'Controle total do relacionamento',
      'Oportunidades de upsell',
      'Fidelização de clientes',
    ],
  },
  {
    id: 2,
    title: 'Representação de Vendas',
    subtitle: 'Foco 100% Comercial',
    icon: Target,
    color: 'green',
    partnerResponsibilities: [
      'Identificação de oportunidades de mercado',
      'Apresentação das soluções aos prospects',
      'Fechamento de contratos de licenciamento',
      'Expansão da carteira de clientes',
    ],
    lxtecResponsibilities: [
      'Implantação completa do sistema',
      'Treinamento dos usuários finais',
      'Suporte técnico direto ao cliente',
      'Manutenção e atualizações contínuas',
    ],
    idealFor:
      'Empresas com forte vocação comercial que buscam representar produtos de qualidade sem investir em estrutura de suporte.',
    benefits: [
      'Foco exclusivo em vendas',
      'Sem necessidade de suporte técnico',
      'Produto premium para representar',
      'Escalabilidade comercial',
    ],
  },
];
export async function generateMetadata() {
  const urlPagina = `https://lxtec.com.br/sevicos`;
  const imageUrl = typeof lxtec === 'string' ? lxtec : lxtec.src

  return {
    title: 'Representação',
    description: 'Soluções completas em tecnologia da informação para impulsionar seu negócio',
    
    alternates: {
      canonical: urlPagina,
    },

    openGraph: {
      title: 'Conheça nossos Serviços',
      description: 'Cuidamos da sua infraestrutura de TI com excelência, unindo gestão de servidores, redes e segurança da informação em um único serviço',
      url: urlPagina,
      siteName: 'Lxtec Informática',
      images: [
        {
          url: imageUrl, 
          width: 800,
          height: 600,
        },
      ],
      locale: 'pt_BR',
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: 'Gestão de Infraestrutura de TI',
      description: 'Proteja os dados mais críticos da sua empresa com nossa solução de backup em nuvem Acronis',
      images: [imageUrl], 
    },
  };
}
export default function PartnershipPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Handshake className="size-4" />
              Programa de Parcerias
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 lg:text-6xl">
              Torne-se um
              {' '}
              <span className="text-blue-600">Parceiro</span>
              {' '}
              e
              <br />
              Represente Nossas Soluções
            </h1>

            <p className="mx-auto max-w-4xl text-xl leading-relaxed text-gray-600">
              Oferecemos modelos de parceria flexíveis para que você possa levar nossas soluções inovadoras a cada vez
              mais clientes. Escolha o formato que melhor se alinha à sua estratégia de negócio e comece a crescer
              conosco.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="https://wa.me/556733261043?text=Olá, preciso de ajuda!">
              <button className="rounded-lg bg-blue-950 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-blue-900 hover:shadow-xl cursor-pointer">
                Quero ser Parceiro
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Partnership Modalities */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">Modalidades de Parceria</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Duas opções estratégicas pensadas para diferentes perfis de negócio
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {partnershipModalities.map((modality) => {
              const Icon = modality.icon;
              const colorClasses = {
                blue: 'bg-blue-600 text-white border-blue-200',
                green: 'bg-green-600 text-white border-green-200',
              };

              return (
                <div
                  key={modality.id}
                  className="rounded-2xl border border-gray-100 bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl"
                >
                  {/* Header */}
                  <div className="mb-8 text-center">
                    <div className={`inline-flex rounded-2xl p-4 ${colorClasses[modality.color]} mb-4`}>
                      <Icon className="size-8" />
                    </div>
                    <h3 className="mb-2 text-2xl font-bold text-gray-900">{modality.title}</h3>
                    <p className="font-medium text-gray-600">{modality.subtitle}</p>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-8 space-y-6">
                    <div>
                      <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                        <Building className="size-5 text-blue-600" />
                        O que o parceiro faz:
                      </h4>
                      <ul className="space-y-2">
                        {modality.partnerResponsibilities.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-gray-700">
                            <CheckCircle className="mt-0.5 size-5 shrink-0 text-green-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                        <Shield className="size-5 text-blue-600" />
                        O que a LXtec faz:
                      </h4>
                      <ul className="space-y-2">
                        {modality.lxtecResponsibilities.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-gray-700">
                            <CheckCircle className="mt-0.5 size-5 shrink-0 text-blue-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div className="mb-6 rounded-xl bg-gray-50 p-6">
                    <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                      <Target className="size-5 text-orange-500" />
                      Ideal para:
                    </h4>
                    <p className="text-gray-700">{modality.idealFor}</p>
                  </div>

                  {/* Benefits */}
                  <div className="mb-8">
                    <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                      <TrendingUp className="size-5 text-green-500" />
                      Principais benefícios:
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {modality.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="size-2 rounded-full bg-blue-500"></div>
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link href="https://wa.me/556733261043?text=Olá, preciso de ajuda!">
                    <button
                      className={`w-full px-6 py-3 ${colorClasses[modality.color]} flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 hover:opacity-90`}
                    >
                      Escolher esta Modalidade
                      <ArrowRight className="size-4" />
                    </button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Guarantee */}
      <section className="bg-white py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center">
            <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4">
              <Shield className="size-8 text-blue-600" />
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Garantia de Qualidade e Evolução</h2>
            <p className="text-xl leading-relaxed text-gray-600">
              Independentemente do modelo escolhido, você representará um produto com a
              <strong className="text-blue-600"> garantia de qualidade e evolução contínua</strong>
              {' '}
              que só a fabricante
              pode oferecer.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      {/* <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold text-white lg:text-4xl">
            Pronto para Começar sua Jornada como Parceiro?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-blue-100">
            Entre em contato conosco e descubra como nossa parceria pode impulsionar seu crescimento no mercado de
            tecnologia.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-blue-600 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-gray-100 hover:shadow-xl">
              <Phone className="size-5" />
              Falar com Especialista
            </button>
            <button className="rounded-lg border-2 border-white px-8 py-4 font-semibold text-white transition-all duration-200 hover:bg-white hover:text-blue-600">
              Baixar Material Completo
            </button>
          </div>
        </div>
      </section> */}
    </div>
  );
}

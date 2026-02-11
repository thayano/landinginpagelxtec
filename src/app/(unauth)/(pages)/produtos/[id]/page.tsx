import { Background } from '@/components/Background';
import { ADSResume } from '@/templates/ADSResume';
import { NotFound } from '@/templates/NotFound';
import { PageTemplate } from '@/templates/PageTemplete';
import lxtec from '@/public/lxtec.webp';
import type { produtosProps } from '../data';
import { produtos } from '../data';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Mail, MapPin, Phone, Shield, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/features/landing/Section';
import Image from 'next/image';
import type { Metadata } from 'next';

const benefits = [
  {
    icon: TrendingUp,
    title: "Aumente a Produtividade",
    description:
      "Automatize tarefas repetitivas e libere sua equipe para focar no que realmente importa. Ganhe até 40% mais tempo produtivo.",
  },
  {
    icon: Clock,
    title: "Reduza Prazos",
    description:
      "Processos que levavam dias agora são concluídos em horas. Acelere entregas e supere expectativas dos clientes.",
  },
  {
    icon: Shield,
    title: "Garanta Conformidade",
    description:
      "Mantenha todos os processos em conformidade com normas e regulamentações. Auditoria simplificada e rastreabilidade total.",
  },
  // {
  //   icon: Zap,
  //   title: "Elimine Gargalos",
  //   description:
  //     "Identifique e resolva pontos de lentidão em tempo real. Fluxo contínuo e sem interrupções para máxima eficiência.",
  // },
  // {
  //   icon: Users,
  //   title: "Melhore a Colaboração",
  //   description:
  //     "Equipes alinhadas e informadas em tempo real. Comunicação clara e transparência em cada etapa do processo.",
  // },
  // {
  //   icon: BarChart3,
  //   title: "Decisões Baseadas em Dados",
  //   description:
  //     "Dashboards inteligentes e relatórios em tempo real. Tome decisões estratégicas com base em dados concretos.",
  // },
]

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}
 
export async function generateMetadata({ params }: Props ): Promise<Metadata> {
  const { id } = await params
  const produto = produtos.find(item => item.id === Number(id));
  if (!produto) {
    return { title: 'Produto não encontrado' };
  }
  
  const urlPagina = `https://lxtec.com.br/produtos/${produto.id}`;
  const imageUrl = typeof produto.image === 'string' ? produto.image : produto.image.src

  return {
    title: produto.subtitle.toUpperCase(),
    description: produto.title,
    
    alternates: {
      canonical: urlPagina,
    },

    openGraph: {
      title: produto.subtitle,
      description: produto.description3,
      url: urlPagina,
      siteName: 'Lxtec Informática',
      images: [
        {
          url: imageUrl, 
          width: 500,
          height: 400,
        },
      ],
      locale: 'pt_BR',
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: produto.title,
      description: produto.description2,
      images: [imageUrl], 
    },
  };
}

export default async function Page({ params }: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  const produto: produtosProps | undefined = produtos.find(item => item.id === Number(id));
  if (produto === undefined) {
    return <NotFound title="Pagina do produto não encontrada!" />;
  }
  return (
    <>
      <PageTemplate image={produto.image} order="order-1">
        <div className="flex flex-col gap-4 ">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-gray-100 px-4 py-1.5 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-900"></span>
            </span>
            <span className="text-secondary-foreground">Automatize suas tarefas: </span>
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-600 bg-clip-text text-sm font-bold uppercase text-transparent">
              {produto.subtitle}
            </div>
          </div>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground lg:text-6xl">
            {produto.title}
          </h1>
          <article className="text-pretty text-lg leading-relaxed text-gray-500 lg:text-xl">
            {produto.descricao}
          </article>
          <Link href="https://wa.me/556733261043?text=Olá, preciso de ajuda!" target='_blank' className='w-fit'>
            <Button size="lg" className="bg-sky-800 text-white hover:bg-sky-800/90 cursor-pointer">
              Solicitar Demonstração
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 pt-4">
            <div className=' border-r border-gray-400 px-2'>
              <div className="text-3xl font-bold text-foreground">+10 Milhões</div>
              <div className="text-sm text-gray-600">Litros de Água Economizados</div>
            </div>
            <div className=' border-r border-gray-400 px-2'>
              <div className="text-3xl font-bold text-foreground">+100 Mil</div>
              <div className="text-sm text-gray-600">Árvores Preservadas</div>
            </div>
            <div className='px-2'>
              <div className="text-3xl font-bold text-foreground ">+10 anos</div>
              <div className="text-sm text-gray-600">No mercado de tecnologia</div>
            </div>
          </div>
        </div>
      </PageTemplate>
      <Background>
        <section id="beneficios" className="bg-secondary py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
                Resultados que transformam seu negócio
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                Não vendemos funcionalidades. Entregamos resultados tangíveis que impactam diretamente seu resultado final.
              </p>
            </div>
            <div className='max-w-7xl mx-auto'>
              <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="border-border bg-white transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                        <benefit.icon className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-card-foreground">{benefit.title}</h3>
                      <p className="leading-relaxed text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Background>
      <PageTemplate image={produto.image2} order="">
        <div className="order-1 space-y-6 lg:order-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-gray-100 px-4 py-1.5 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-900"></span>
            </span>
            <span className="text-secondary-foreground">Conheça nossos diferenciais</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Visualize e controle cada etapa do processo
          </h2>
          <article className="mb-8 text-lg leading-relaxed text-gray-700">
            {produto.description2}
          </article>
          <ul className="space-y-3">
            {produto.item.map((item, index) => (
              <li className="flex items-start gap-3" key={index}>
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-300">
                  <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                </div>
                <span className="leading-relaxed text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageTemplate>
      <ADSResume />
      <Section className="py-16">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div className="flex flex-col gap-8 ">
            <header>
              <h2 className="py-8 text-4xl font-bold tracking-tighter text-[#181818] sm:text-5xl md:text-6xl lg:text-7xl">Lxtec Informática</h2>
              <article>
                Há mais de uma década, a LXTEC Informática impulsiona o sucesso de seus clientes com soluções tecnológicas sob medida. Somos especialistas em desenvolver, implementar e administrar tecnologias que impulsionam eficiência, promovem crescimento sustentável e simplificam processos.
              </article>
            </header>
            <Image src={lxtec} alt="imagem da empresa" width={500} className="rounded-lg" />
          </div>
          <div className="flex flex-col gap-2 rounded-lg bg-gray-50 px-8">
            <Card className="border-none bg-transparent shadow-none">
              <CardContent className="">
                <div className="flex flex-col items-start">
                  <h3 className="mb-2 font-semibold text-slate-800">Portas Abertas para Você!</h3>
                  <p className="text-sm text-muted-foreground">Entre em contato para saber mais ou venha nos fazer uma visita e tomar um café.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none bg-transparent shadow-none">
              <CardContent className="">
                <div className="flex items-center gap-4 ">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                    <MapPin className="size-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-slate-800">Endereço</h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      R. Dr. Mario Corrêa, 437
                      <br />
                      Vila Gloria, Campo Grande - MS
                      <br />
                      79004-110
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none bg-transparent shadow-none ">
              <CardContent className="">
                <div className="flex items-center gap-4 ">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                    <Phone className="size-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-slate-800">Ligações e WhatsApp</h3>
                    <div className="space-y-1">
                      <p className="flex items-center gap-2 text-sm text-slate-600">
                        Administrativo:
                        +55 (67) 3326-5551
                      </p>
                      <p className="flex items-center gap-2 text-sm text-slate-600">
                        Aréa Técnica:
                        +55 (67) 3326-1043
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none bg-transparent shadow-none ">
              <CardContent className="">
                <div className="flex items-center gap-4 ">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                    <Mail className="size-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-slate-800">E-mail</h3>
                    <div className="space-y-1">
                      <p className="text-sm text-slate-600">lxtec@lxtec.com.br</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none bg-transparent shadow-none ">
              <CardContent className="">
                <div className="flex items-center gap-4 ">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                    <Clock className="size-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-slate-800">Horário de Funcionamento</h3>
                    <div className="space-y-1">
                      <p className="text-sm text-slate-600">Segunda a Sexta: 7h às 18:30h</p>
                      <p className="text-sm text-slate-600">Sábado: 7h às 12h</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-200 py-8"></div>

      </Section>
    </>
  );
};

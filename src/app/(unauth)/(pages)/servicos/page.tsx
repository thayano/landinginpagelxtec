
import type { LucideIcon } from 'lucide-react';
import { Award, Briefcase, HeartHandshake, Shield } from 'lucide-react';
import Image, { type StaticImageData } from 'next/image';
import { Button } from '@/components/ui/button';
import { Section } from '@/features/landing/Section';
import backup from '@/public/backup.jpg';
import datacenter from '@/public/datacenter.jpg';
import gestao from '@/public/gestao.jpg';
import download from '@/public/vendas.jpg';
import HeroService from '@/templates/HeroService';

type featureList = {
  name: string;
  description: string;
  icon: LucideIcon;
  image: StaticImageData;
};

export async function generateMetadata() {
  const urlPagina = `https://lxtec.com.br/sevicos`;
  const imageUrl = typeof gestao === 'string' ? gestao : gestao.src

  return {
    title: 'Serviços',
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

const features: featureList[] = [
  {
    name: 'Gestão de Infraestrutura de TI',
    description:
      'Cuidamos da sua infraestrutura de TI com excelência, unindo gestão de servidores, redes e segurança da informação em um único serviço. Atuamos com ambientes Linux e Windows, roteadores Mikrotik, switches gerenciáveis, firewalls, VLANs, Wi-Fi corporativo e serviços em nuvem. Garantimos alta disponibilidade, desempenho e conectividade segura, com suporte remoto e presencial realizado por equipe certificada. Desde a estruturação até o monitoramento proativo, entregamos confiabilidade e tranquilidade para ambientes corporativos de pequeno, médio e grande porte.',
    icon: HeartHandshake,
    image: gestao,
  },
  {
    name: 'Data Center e Locação de TI',
    description:
      'Com nossa estrutura própria de Data Center, oferecemos locação de servidores físicos, VPS, soluções em nuvem e outsourcing de impressão com excelência. Reduza custos operacionais com equipamentos de alto desempenho entregues prontos para uso, com suporte, manutenção, link com IP fixo, backup e segurança gerenciada inclusos. Nosso serviço de outsourcing de impressão é um dos braços fortes da LXtec, com fornecimento de impressoras, suprimentos, monitoramento de uso e suporte técnico completo, ideal para empresas que buscam controle e eficiência.',
    icon: Award,
    image: datacenter,
  },
  {
    name: 'Venda Corporativa de Equipamentos e Soluções',
    description:
      'Na LXtec, nossa venda é voltada para empresas, com foco em ambientes corporativos que exigem confiabilidade, desempenho e suporte. Comercializamos servidores, desktops empresariais, switches, roteadores, impressoras, nobreaks, softwares e licenças profissionais como antivírus, Windows Server, backup e virtualização. Atuamos como consultoria técnica, dimensionando e entregando a solução ideal para cada necessidade, com garantia, instalação e suporte pós-venda inclusos. Não trabalhamos com varejo nem montagens domésticas: nossa missão é atender o setor empresarial com seriedade e excelência.',
    icon: Shield,
    image: download,
  },
  {
    name: 'Backup em Nuvem com Acronis',
    description:
      'Proteja os dados mais críticos da sua empresa com nossa solução de backup em nuvem Acronis, homologada e gerenciada pela LXtec. Atuamos como parceiro oficial da Acronis e contamos com Data Center próprio em Campo Grande-MS, pronto para receber, armazenar e proteger seus dados com total segurança, criptografia e alta disponibilidade. O backup é automatizado, monitorado, com alertas e relatórios em tempo real, além de restauração rápida e suporte técnico local. Ideal para ambientes corporativos que não podem correr riscos com perda de informações, sequestro de dados (ransomware) ou falhas operacionais.',
    icon: Briefcase,
    image: backup,
  },
];

function Features() {
  return (
    <section className="rounded-lg py-16">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">Conheça Nossos Serviços</h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Soluções completas em tecnologia da informação para impulsionar seu negócio.
          </p>
        </div>

        <div className="space-y-24">
          {features.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.name}
                className={`flex flex-col py-16 ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12 lg:gap-16`}
              >
                <div className="w-full flex-1">
                  <div className="group relative overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src={service.image || '/placeholder.svg'}
                      alt={service.name}
                      width={600}
                      height={400}
                      className="h-[400px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                </div>
                <div className="w-full flex-1">
                  <div className="max-w-xl">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="rounded-xl bg-blue-600 p-3 shadow-lg">
                        <Icon className="size-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{service.name}</h3>
                    </div>
                    <p className="mb-8 text-lg leading-relaxed text-gray-700">{service.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="border-t">
      <div className="container flex flex-col items-center gap-4 py-24 text-center md:py-32">
        <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
          Pronto para revolucionar seu negócio?
        </h2>
        <p className="max-w-2xl leading-normal text-muted-foreground sm:text-xl sm:leading-8">
          A LXtec está preparada para ser sua parceira estratégica em tecnologia, contribuindo diretamente com a eficiência operacional e a sustentabilidade do seu negócio.
          Entre em contato com a Lxtec e descubra a solução certa para o seu próximo projeto.
        </p>
        <Button size="lg" className="mt-4" variant={'outline'}>
          Fale conosco
        </Button>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        <div className="absolute right-0 top-28 size-[500px] bg-blue-500/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 size-[500px] bg-purple-500/10 blur-[100px]" />
      </div>
      <div className="relative z-10">
        <HeroService />
        <Section>
          <Features />
          <CTA />
        </Section>
      </div>
    </div>
  );
}

/* eslint-disable jsx-a11y/iframe-has-title */
/* eslint-disable react-dom/no-missing-iframe-sandbox */
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

import { Background } from '@/components/Background';
import { Card, CardContent } from '@/components/ui/card';
import { CenteredHero } from '@/features/landing/CenteredHero';
import { Section } from '@/features/landing/Section';
import lxtec from '@/public/lxtec.webp';

export async function generateMetadata() {
  const urlPagina = `https://lxtec.com.br/sevicos`;
  const imageUrl = typeof lxtec === 'string' ? lxtec : lxtec.src

  return {
    title: 'Contato',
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

export default function Page() {
  return (
    <div>
      <Background className="bg-slate-900">
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0" />
            <div className="absolute right-0 top-28 size-[500px] bg-blue-500/10 blur-[100px]" />
            <div className="absolute bottom-0 left-0 size-[500px] bg-purple-500/10 blur-[100px]" />
          </div>
          <div className="relative z-10">
            <Section className="py-32">
              <CenteredHero
                title={<h1 className="mx-auto max-w-2xl text-6xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  Entre em contato com a Lxtec!
                </h1>}
                description="Descubra a solução certa para o seu próximo projeto. Estamos aqui para ajudar você a transformar suas ideias em realidade. Entre em contato conosco e descubra como podemos colaborar juntos."
              >
              </CenteredHero>
            </Section>
          </div>
        </div>
      </Background>
      <Section className="py-32">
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
          <Card className="w-full overflow-hidden rounded-2xl border p-0">
            <div className="aspect-[6/2] w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.012543118833!2d-54.60533512401657!3d-20.4635189531856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9486e8a69a8b3873%3A0x2b5420173e35fafb!2sR.%20Sete%20de%20Setembro%2C%20737%20-%20Centro%2C%20Campo%20Grande%20-%20MS%2C%2079002-130!5e0!3m2!1spt-BR!2sbr!4v1729548057287!5m2!1spt-BR!2sbr"
                className="size-full border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </Card>
      </Section>
    </div>
  );
}

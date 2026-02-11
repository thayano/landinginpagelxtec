'use client';

import Link from 'next/link';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CenteredMenu } from '@/features/landing/CenteredMenu';
import { Section } from '@/features/landing/Section';
import { cn } from '@/utils/Helpers';
import { Logo } from './Logo';
import { MenuItem } from '@/components/MenuItem';
// const servicos: { title: string; href: string; description: string }[] = [
//   {
//     title: 'Administração de Servidores',
//     href: '/servicos/1',
//     description:
//       'Monitoramento, manutenção e suporte completo para garantir a alta disponibilidade e segurança dos seus servidores.',
//   },
//   {
//     title: 'Administração de Redes',
//     href: '/servicos/2',
//     description:
//       'Gestão completa da infraestrutura de redes com foco em segurança, desempenho e conectividade contínua. ',
//   },
//   {
//     title: 'Locação de Servidores e Impressoras',
//     href: '/servicos/3',
//     description:
//       'Reduza custos com a locação de equipamentos de alta performance, com suporte e manutenção inclusos.',
//   },
//   {
//     title: 'Gestão de Infraestrutura de TI',
//     href: '/servicos/4',
//     description: 'Suporte completo para servidores e redes com foco em disponibilidade, segurança e desempenho. Gerenciamos sua TI de ponta...',
//   },
//   {
//     title: 'DATA CENTER e Locação de TI',
//     href: '/servicos/5',
//     description:
//       'Infraestrutura sob demanda com locação de servidores, VPS, impressoras e soluções em nuvem. Reduza custos com sup...',
//   },
//   {
//     title: 'Fornecimento Corporativo',
//     href: '/servicos/6',
//     description:
//       'Comercialização de equipamentos, licenças e softwares 100% voltada para empresas. Soluções personalizadas com ins...',
//   },
// ];

const produtos: { title: string; href: string; description: string }[] = [
  {
    title: 'Lx Processos',
    href: '/produtos/1',
    description:
      'Elimine a burocracia da assinatura em papel. Com nosso módulo de Assinatura Digital, você formaliza... ',
  },
  {
    title: 'Lx Sign',
    href: '/produtos/2',
    description:
      'Elimine a burocracia da assinatura em papel. Com nosso módulo de Assinatura Digital, você formaliza... ',
  },
  {
    title: 'Lx Ged',
    href: '/produtos/3',
    description:
      'Tenha a segurança de uma gestão digital e elimine o uso de papel.',
  },
  {
    title: 'Lx Legislatura',
    href: '/produtos/5',
    description: 'Nossa plataforma web para gestão de atos legais simplifica todo o processo...',
  },
  {
    title: 'Lx Control',
    href: '/produtos/4',
    description:
      'Nossa plataforma web unifica as complexas rotinas da controladoria.',
  },
  {
    title: 'Lx Ouvidoria',
    href: '/produtos/6',
    description:
      'Cri um canal de comunicação transparente, ágil e gerencie suas manifestações.',
  },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);
  return (
    <Section
      className={cn(
        'px-3 py-4 w-full z-50 top-0 md:shadow',
        'relative bg-white',
        'md:fixed',
      )}

    >
      <CenteredMenu
        logo={<Logo isTextHidden />}
      >
        <MenuItem title='Home'>
          <ul className="grid w-[250px] gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.80fr_1fr]">
            <li className="row-span-3 rounded-lg bg-blue-950 hover:bg-blue-900">
              <a
                className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 text-white to-muted p-6 no-underline focus:shadow-md"
                href="/"
              >
                <div className="mb-2 mt-4 text-lg font-medium">
                  Lxtec Informática
                </div>
                <p className="text-sm leading-tight text-gray-300">
                  Sua parceira estratégica para impulsionar eficiência, crescimento e sustentabilidade.
                </p>
              </a>
            </li>
            <Link href={"#"} className="rounded-lg py-2 px-4 hover:bg-gray-100">
              <p className='font-medium'>Quem Somos?</p>
              <span className='text-gray-700 text-sm'>
                Conheça nossa historia.
              </span>
            </Link>
            <Link href={"/programa-representacao"} className="rounded-lg py-2 px-4 hover:bg-gray-100">
              <p className='font-medium'>Programa de Representação</p>
              <span className='text-gray-700 text-sm'>Buscamos parceiros comprometidos em levar nossas soluções ao mercado.</span>
            </Link>
            <Link href={"#"} className="rounded-lg py-2 px-4 hover:bg-gray-100">
              <p className='font-medium'>Visão e Propósito</p>
              <span className='text-gray-700 text-sm'>Descubra nossão visão e quais são os nossos valores.</span>
            </Link >
          </ul>
        </MenuItem>
        <MenuItem title='Produtos'>
          <ul className="grid w-[250px] gap-2 md:w-[400px] md:grid-cols-3 lg:w-[700px]">
            <li className="row-span-3 rounded-lg bg-sky-700 p-2 hover:bg-sky-800 transition-all">
              <Link
                className="outline-hidden flex size-full select-none flex-col text-white justify-end rounded-md from-muted/50 to-muted p-6 no-underline focus:shadow-md"
                href="/"
              >
                <div className="mb-2 mt-4 text-lg font-medium">
                  Conheça nossos produtos!
                </div>
                <p className="text-sm leading-tight text-gray-200">
                  Descubra como nossos softwares podem otimizar seu trabalho e impulsionar seus resultados.
                </p>
              </Link>
            </li>
            {produtos.map(component => (
              <Link
                className="rounded-lg py-2 px-4 hover:bg-gray-100"
                key={component.title}
                href={component.href}
              >
                <p className='font-medium'>{component.title}</p>
                <span className='text-gray-700 text-sm'>{component.description}</span>
                
              </Link>
            ))}
          </ul>
        </MenuItem>
        <MenuItem title='Serviços'>
          <ul className="grid w-[250px] gap-2 md:w-[400px] lg:w-[400px] md:grid-cols-2">
            <li className="row-span-3 rounded-lg bg-cyan-300 p-2 hover:bg-cyan-400  transition-all">
              <Link
                className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 to-muted p-4 no-underline focus:shadow-md"
                href="/servicos"
              >
                <div className="mb-2 mt-4 text-md font-medium">
                  Veja o que temos a oferecer.
                </div>
                <span className='text-gray-700 text-sm'>
                  Soluções tecnológicas para um crescimento eficiente
                </span>
              </Link>
            </li>
              <Link
                href={"/servicos"} 
                className="rounded-lg p-2 py-2 px-4 hover:bg-gray-100"
              >
                <p className='font-medium'>Conheça nossas soluções</p>
                <span className='text-gray-700 text-sm'>
                  Somos especialistas em desenvolver, implementar e administrar tecnologias que impulsionam eficiência, promovem crescimento sustentável e simplificam processos.
                </span>
              </Link>
          </ul>
        </MenuItem>
        <MenuItem title='Atendimento'>
          <ul className="grid w-[250px] gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.80fr_1fr]">
            <li className="row-span-3 rounded-lg bg-teal-300 hover:bg-teal-400 transition-all">
                <Link
                  className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 to-muted p-6 no-underline focus:shadow-md"
                  href="/"
                >
                  <div className="mb-2 mt-4 text-lg font-medium">
                    Precisa de suporte?
                  </div>
                  <p className="text-sm leading-tight text-gray-700">
                    Estamos aqui para ajudar. Explore nossas opções de contato.
                  </p>
                </Link>
            </li>
            <Link
              href="https://get.teamviewer.com/lxtec"
              className="rounded-lg py-2 px-4 hover:bg-gray-100"
            >
              <p className='font-medium'>TeamViewer</p>
              <span className='text-gray-700 text-sm'>
                  Inicie uma sessão de suporte para receber ajuda instantânea em seu computador.
              </span>
            </Link>
            <Link href="https://atendimento.lxtec.com.br/login" className="rounded-lg py-2 px-4 hover:bg-gray-100">
                <p className='font-medium'>Portal de Chamados</p>
                <span className='text-gray-700 text-sm'>
                  Abra um novo chamado ou verifique o andamento de suas solicitações.
                </span>
            </Link>
            <Link href="https://wa.me/556733261043?text=Olá, preciso de ajuda!" className="rounded-lg py-2 px-4 hover:bg-gray-100">
              <p className='font-medium'>WhatsApp</p>
              <span className='text-gray-700 text-sm'>
                Fale com um de nossos especialistas para um atendimento rápido e direto.
              </span>
            </Link>
          </ul>
        </MenuItem>
        <Link href="/contato">
          <Button className="bg-blue-950 text-white font-medium cursor-pointer px-6">
            Fale Conosco
          </Button>
        </Link>

        {/* <NavigationMenu className="">
          <NavigationMenuList className={cn(`flex flex-col md:flex-row ${props.menu_color ?? 'text-white'}`, {
            'text-black': scrolled,
            'text-white': !scrolled && props.menu_color !== 'text-black',
          })}
          >
            <NavigationMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger id="home">
                  Home
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <ul className="grid w-[250px] gap-2 p-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.80fr_1fr]">
                  <li className="row-span-3 rounded-lg bg-blue-100 p-2 hover:bg-blue-200">
                    <NavigationMenuLink asChild>
                      <a
                        className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 to-muted p-6 no-underline focus:shadow-md"
                        href="/"
                      >
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Lxtec Informática
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Sua parceira estratégica para impulsionar eficiência, crescimento e sustentabilidade.
                        </p>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  <ListItem href="#quem_somos" title="Quem Somos?" className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100">
                    Conheça nossa historia.
                  </ListItem>
                  <ListItem href="/programa-representacao" title="Programa de Representação" className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100">
                    Buscamos parceiros comprometidos em levar nossas soluções ao mercado.
                  </ListItem>
                  <ListItem href="#visao" title="Visão e Propósito" className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100">
                    Descubra nossão visão e quais são os nossos valores.
                  </ListItem>
                </ul>
                </DropdownMenuContent>
              </DropdownMenu>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Produtos</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[250px] gap-2 p-2 md:w-[400px] md:grid-cols-3 lg:w-[700px]">
                  <li className="row-span-3 rounded-lg bg-indigo-100 p-2 hover:bg-indigo-200">
                    <NavigationMenuLink asChild>
                      <a
                        className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 to-muted p-6 no-underline focus:shadow-md"
                        href="/"
                      >
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Conheça nossos produtos!
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Descubra como nossos softwares podem otimizar seu trabalho e impulsionar seus resultados.
                        </p>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  {produtos.map(component => (
                    <ListItem
                      className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100"
                      key={component.title}
                      title={component.title}
                      href={component.href}
                    >
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger id="servicos">Serviços</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[250px] gap-2 p-2 md:w-[400px] lg:w-[400px]">
                  <li className="row-span-3 rounded-lg bg-cyan-100 p-2 hover:bg-cyan-200">
                    <NavigationMenuLink asChild>
                      <a
                        className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 to-muted p-6 no-underline focus:shadow-md"
                        href="/servicos"
                      >
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Veja o que temos a oferecer.
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Somos especialistas em desenvolver, implementar e administrar tecnologias que impulsionam eficiência, promovem crescimento sustentável e simplificam processos.
                        </p>
                      </a>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger id="servicos">Atendimento</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[250px] gap-2 p-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.80fr_1fr]">
                  <li className="row-span-3 rounded-lg bg-teal-100 p-2 hover:bg-teal-200">
                    <NavigationMenuLink asChild>
                      <a
                        className="outline-hidden flex size-full select-none flex-col justify-end rounded-md from-muted/50 to-muted p-6 no-underline focus:shadow-md"
                        href="/"
                      >
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Precisa de suporte?
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Estamos aqui para ajudar. Explore nossas opções de contato.
                        </p>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  <ListItem
                    href="https://get.teamviewer.com/lxtec"
                    title="TeamViewer"
                    className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100"
                  >
                    Inicie uma sessão de suporte para receber ajuda instantânea em seu computador.
                  </ListItem>
                  <ListItem href="https://atendimento.lxtec.com.br/login" title="Portal de Chamados" className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100">
                    Abra um novo chamado ou verifique o andamento de suas solicitações.
                  </ListItem>
                  <ListItem href="https://wa.me/556733261043?text=Olá, preciso de ajuda!" title="WhatsApp" className="rounded-lg p-2 bg-gray-50 hover:bg-gray-100">
                    Fale com um de nossos especialistas para um atendimento rápido e direto.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/contato">
                <Button variant="secondary" className="bg-white opacity-100">
                  Contato
                </Button>
              </Link>
            </NavigationMenuItem>
            
          </NavigationMenuList>
          <NavigationMenuItem>
              
        </NavigationMenuItem>
        </NavigationMenu> */}
      </CenteredMenu>
    </Section>
  );
};

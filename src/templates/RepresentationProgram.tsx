import Image from 'next/image';
import Link from 'next/link';

import { Background } from '@/components/Background';
import { Button } from '@/components/ui/button';
import { Section } from '@/features/landing/Section';
import pr_image from '@/public/pr.png';

import { Evaluations } from './Evaluations';

export const RepresentationProgram = () => {
  return (
    <Background className="bg-[#26292E]">
      <Section>
        <main className="rounded-3xl bg-[#2E3238] p-4 shadow-lg lg:p-16" id="programa_representacao">
          <div className="flex flex-col lg:flex-row lg:gap-16">
            <div className=" flex items-center justify-center rounded-3xl bg-amber-50">
              <Image alt="" src={pr_image} width={400} className="min-w-56" />
            </div>
            <div className="flex flex-col lg:gap-8">
              <div className="text-white">
                <h2 className="py-4 text-4xl font-semibold">Programa de Representação</h2>
                <article className="text-gray-300">
                  E se sua empresa pudesse levar inovação e tecnologia de ponta para o mercado com a sua própria força?
                  Nosso programa de representação foi criado para construir parcerias de sucesso, oferecendo o suporte e a flexibilidade que você precisa para alcançar novos horizontes.
                </article>
              </div>
              <div className="mt-2 flex gap-4">
                <div className="rounded-full bg-gradient-to-br from-teal-500 via-transparent to-blue-400 p-px">
                  <Link href="/programa-representacao" className='bg-teal-500 rounded-full py-2 text-white hover:bg-[#2E3238] transition'>
                    <Button className="rounded-full px-16 uppercase cursor-pointer">Saiba Mais</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </Section>
      <Evaluations />
    </Background>
  );
};

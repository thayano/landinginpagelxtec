import { Section } from '@/features/landing/Section';
import caixa from '@/public/caixa.png';
import visao from '@/public/visao.png';
import Image from 'next/image';

export const Vision = () => {
  return (
    <>
      <Section >
        <main className="grid items-center grid-cols-1 gap-10 md:grid-cols-2 ">
          <section id="quem_somos">
            <h2 className="py-4 text-5xl font-semibold">Quem Somos?</h2>
            <article className="mt-4 ">
              Há mais de uma década, a LXTEC Informática impulsiona o sucesso de seus clientes com soluções tecnológicas sob medida.
              Nossa equipe, apaixonada por tecnologia, transforma desafios em oportunidades, entregando produtos e serviços inovadores que simplificam a gestão da informação e potencializam negócios.
              Acreditamos que a inovação constante é a chave para construir um futuro mais conectado, eficiente e seguro.
            </article>
          </section>
          <div className='justify-end '>
            <div className="w-full flex-1 flex justify-center">
              <div className='relative rounded-2xl'>
                <Image
                  src={caixa || '/placeholder.svg'}
                  alt={'Image'}
                  className="rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </main>
      </Section>
      <Section >
        <main className="grid items-center grid-cols-1 gap-10 md:grid-cols-2 ">
          <div className='justify-end '>
            <div className="w-full flex-1 flex justify-center">
              <div className='relative rounded-2xl'>
                <Image
                  src={visao || '/placeholder.svg'}
                  alt={'Image'}
                  className="rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-5xl">Visão</h3>
            <p>
              Viabilizar as melhores experiências tecnológicas que conectam pessoas,
              entregando soluções mais eficientes e seguras.
            </p>
            <h3 className="text-5xl font-semibold text-foreground mt-10">Propósito</h3>
            <p>
              Conectar tecnologia e pessoas com soluções seguras que facilitam,
              transformam e melhoram o dia a dia de empresas e da sociedade.
            </p>
          </div>
        </main>
      </Section>
    </>
  );
};

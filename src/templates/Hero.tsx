import Image from 'next/image';

import { CenteredHero } from '@/features/landing/CenteredHero';
import { Section } from '@/features/landing/Section';
import hero_image from '@/public/hero.webp';

import { Navbar } from './Navbar';
import Link from 'next/link';

export const Hero = () => {
  return (
    <div className="bg-black">
      <Image
        alt="imagem hero"
        src={hero_image}
        placeholder="blur"
        priority
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw"
        quality={70}
        style={{
          objectFit: 'cover',
        }}
      />
      <div className="absolute min-h-screen w-full bg-black opacity-35"></div>
      <Navbar />
      <Section className="relative min-h-screen py-36">
        <CenteredHero
          title={(
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Transformamos desafios em{" "}
              <span className="text-blue-400 dark:text-blue-400 drop-shadow-md hover:drop-shadow-lg transition-all duration-300 ease-in-out cursor-default">
                soluções
              </span>{" "}
              com tecnologia e{" "}
              <span className="text-blue-400 dark:text-blue-400 drop-shadow-md hover:drop-shadow-lg transition-all duration-300 ease-in-out cursor-default">
                inovação
              </span>
            </h1>
          )}
          description='A Lxtec é a sua parceira estratégica para impulsionar eficiência, crescimento e sustentabilidade. Vamos encontrar juntos a solução certa para sua empresa.'
          buttons={(
            <Link
              href="/servicos"
            >
              <button className="rounded-lg cursor-pointer bg-white px-16 py-2 font-semibold text-gray-800 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-gray-100 hover:shadow-xl">
                Saiba Mais
              </button>
            </Link>
          )}
        />
      </Section>
    </div>
  );
};

import { Background } from '@/components/Background';
import { SectionSideBySide } from '@/features/landing/SectionSideBySide';
import banner from '@/public/banner_ok 1.png';

export const ADS = () => {
  return (
    <Background className='py-8'>
      <SectionSideBySide image={banner} variant='secondary'>
        <div className="flex h-full flex-col items-center justify-center">
          <header>
            <h2 className="mx-auto max-w-5xl text-2xl font-bold tracking-tight md:text-6xl">
              Soluções sob medida que conectam{' '}
              <span className="bg-gradient-to-r from-cyan-700 to-blue-600 bg-clip-text text-transparent pr-2">
                tecnologia,  
              </span>
               estratégia e processos.
            </h2>
          </header>
          <p className="mx-auto mt-8 max-w-3xl text-lg text-muted-foreground md:text-xl">
            Atendimento especializado, equipe qualificada e infraestrutura eficiente para
            levar sua empresa ao próximo nível. O próximo passo da sua empresa na
            tecnologia é com a Lxtec.
          </p>
        </div>
      </SectionSideBySide>
    </Background>
  );
};

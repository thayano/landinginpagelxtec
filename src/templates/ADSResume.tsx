import { Background } from '@/components/Background';
import { Button } from '@/components/ui/button';
import { Section } from '@/features/landing/Section';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export const ADSResume = () => {
  return (
    <Background className='bg-[#181818]'>

    <Section>
      {/* <ADSBanner
        title="Ficou com alguma duvida?"
        description="A LXtec está preparada para ser sua parceira estratégica em tecnologia, contribuindo diretamente com a eficiência operacional e a sustentabilidade do seu negócio. Entre em contato com a Lxtec e descubra a solução certa para o seu próximo projeto."
        buttons={(
          <a
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
            href="https://wa.me/556733261043?text=Olá, preciso de ajuda!"
            target="_blank"
          >
            Fale Conosco
          </a>
        )}
      /> */}
       <section className=" py-20 text-white lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-5xl">
            Pronto para transformar seus processos?
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-gray-200 lg:text-xl">
            Junte-se a mais de 5.000 usuários que já otimizaram suas operações e reduziram custos significativamente
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              Agendar Demonstração Gratuita
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Link href={"https://wa.me/556733261043?text=Olá, preciso de ajuda!"}>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/20 text-black hover:bg-primary-foreground/10 sm:w-auto cursor-pointer bg-white"
              >
                Falar com Especialista
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary-foreground/80" />
              <span className="text-sm text-primary-foreground/80">Suporte especializado </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary-foreground/80" />
              <span className="text-sm text-primary-foreground/80">Atendimento personalizado</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary-foreground/80" />
              <span className="text-sm text-primary-foreground/80">Adaptado a suas necessidades</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    </Section>
    </Background>

  );
};

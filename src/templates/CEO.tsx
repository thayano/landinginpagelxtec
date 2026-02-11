import Image from 'next/image';

import { Section } from '@/features/landing/Section';
import ceo from '@/public/uglaybe.jpg';

export const CEO = () => {
  return (
    <Section
      subtitle="CONNECTING YOU TO THE FUTURE"
    >
      <main className="lg:px-16">
        <div className="rounded-2xl bg-gradient-to-r from-teal-500 via-slate-50 to-indigo-500 p-px">
          <div className="flex flex-col items-center justify-center gap-8 rounded-2xl bg-white py-8 lg:px-32">
            <div className="size-24 rounded-full bg-gradient-to-br from-blue-500 via-slate-500 to-rose-500 p-px">
              <Image src={ceo} alt="imagem do ceo" className="rounded-full" />
            </div>
            <article className="text-center italic">
              "Construímos nossa empresa de sucesso unindo talento e relacionamentos de confiança que geram valor em cada conquista."
            </article>
            <div className="text-center">
              <h3 className="font-medium">Uglaybe Fernandes Farias</h3>
              <p className="text-xs uppercase text-muted-foreground">CEO fundador da Lxtec</p>
            </div>
          </div>
        </div>
      </main>
    </Section>
  );
};

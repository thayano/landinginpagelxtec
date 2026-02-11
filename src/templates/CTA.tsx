import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { CTABanner } from '@/features/landing/CTABanner';
import { Section } from '@/features/landing/Section';
import instagram from '@/public/instagram.png';
import linkedin from '@/public/linkedin_icon.png';

export const CTA = () => {
  return (
    <Section>
      <CTABanner
        title="Cada desafio tem a solução certa"
        description="Vamos encontrar a sua?"
        buttons={(
          <div className="flex flex-col items-center justify-center gap-10 text-white">
            <Link
              href="https://wa.me/556733261043?text=Olá, preciso de ajuda!"
              className=""
            >
              <Button
                className="bg-blue-500 hover:bg-blue-600 cursor-pointer"
              >
                Entre em contato
              </Button>
            </Link>
            <h3 className="">
              Siga nossas redes sociais
            </h3>
            <div className="flex gap-4">
              <Link href="https://br.linkedin.com/company/lxtec-informatica" target="_blank">
                <div className="flex size-8 items-center justify-center rounded-full bg-gray-800 transition hover:bg-blue-500">
                  <Image alt="" src={linkedin} width={14} />
                </div>
              </Link>
              <Link href="https://www.instagram.com/lxtecinformatica/?igsh=MWVwZHhqcnBqMG1tcw%3D%3D" target="_blank">
                <div className="flex size-8 items-center justify-center rounded-full bg-gray-800 transition hover:bg-blue-500">
                  <Image alt="" src={instagram} width={14} />
                </div>
              </Link>
            </div>
          </div>
        )}
      />
    </Section>
  );
};

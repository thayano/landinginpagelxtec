import { dataProduct } from '@/data/data';
import { FeatureCard } from '@/features/landing/FeatureCard';
import { Section } from '@/features/landing/Section';
import type { FeatureCardTypes } from '@/types/Data';

export default async function Page() {
  return (
    <>
      <Section
        title="Conheça Nossos Sistemas"
        description="Soluções inteligentes para otimizar sua gestão e acelerar seu crescimento."
        className="mt-32"
      >
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 py-16 md:grid-cols-3">
          {dataProduct.map((item: FeatureCardTypes) => (
            <FeatureCard
              title={item.title}
              subtitle={item.subtitle}
              color={item.color}
              link={item.link}
              key={item.title}
            >
              <article>
                {item.description}
              </article>
            </FeatureCard>
          ))}
        </div>
      </Section>
    </>

  );
}

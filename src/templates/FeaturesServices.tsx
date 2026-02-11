import { dataService } from '@/data/data';
import { FeatureCard } from '@/features/landing/FeatureCard';
import { Section } from '@/features/landing/Section';
import type { FeatureCardTypes } from '@/types/Data';

export const FeaturesServices = () => {
  return (
    <Section
      title="Serviços de T.I."
      description=""
    >
      <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-3">
        {dataService.map((item: FeatureCardTypes) => (
          item.priority
            ? (
                <FeatureCard
                  title={item.title}
                  subtitle={item.subtitle}
                  color={item.color}
                  link="/servicos"
                  key={item.title}
                >
                  <article>
                    {item.description}
                  </article>
                </FeatureCard>
              )
            : null
        ))}
      </div>
    </Section>
  );
};

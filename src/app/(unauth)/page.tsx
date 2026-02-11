
import { ADS } from '@/templates/ADS';
import { CEO } from '@/templates/CEO';
import { Features } from '@/templates/Features';
import { FeaturesServices } from '@/templates/FeaturesServices';
import { Footer } from '@/templates/Footer';
import { Hero } from '@/templates/Hero';
import { RepresentationProgram } from '@/templates/RepresentationProgram';
import { Sponsors } from '@/templates/Sponsors';
import { Vision } from '@/templates/Vision';

export async function generateMetadata() {
  return {
    title: 'Lxtec Informática',
    description: 'A Lxtec é a sua parceira estratégica para impulsionar eficiência, crescimento e sustentabilidade.',
  };
}

const IndexPage = () => {

  return (
    <>
      <Hero />
      <Features />
      <FeaturesServices />
      <ADS />
      <RepresentationProgram />
      <Sponsors />
      <CEO />
      <Vision />
      <Footer />
    </>
  );
};

export default IndexPage;

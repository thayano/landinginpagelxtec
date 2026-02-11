// import { useTranslations } from 'next-intl';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Section } from '@/features/landing/Section';

export const FAQ = () => {
  // const t = useTranslations('FAQ');

  return (
    <Section>
      <Accordion type="multiple" className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>question</AccordionTrigger>
          <AccordionContent>answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>question</AccordionTrigger>
          <AccordionContent>answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>question</AccordionTrigger>
          <AccordionContent>answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>questio</AccordionTrigger>
          <AccordionContent>answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger>question</AccordionTrigger>
          <AccordionContent>answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6">
          <AccordionTrigger>question</AccordionTrigger>
          <AccordionContent>answer</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Section>
  );
};

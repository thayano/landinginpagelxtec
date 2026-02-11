import type { StaticImageData } from 'next/image';
import type React from 'react';

import { SectionSideBySide } from '@/features/landing/SectionSideBySide';
import { cn } from '@/utils/Helpers';

type orderType = 'order-1' | '';
export const PageTemplate = (props: {
  image: StaticImageData;
  children: React.ReactNode;
  order: orderType;
  className?: string;
}) => {
  return (
    <div className={cn('py-32', props.className)}>
      <SectionSideBySide image={props.image} order={props.order} variant='secondary'>
        {props.children}
      </SectionSideBySide>
    </div>
  );
};

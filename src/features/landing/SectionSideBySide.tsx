import Image, { type StaticImageData } from 'next/image';

import { cn } from '@/utils/Helpers';

type order = 'order-1' | '';
type SectionSideVariante = 'default' | 'secondary';

export const SectionSideBySide = ({
  children,
  title,
  description,
  image,
  order,
  variant = 'default', 
}: {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  image: StaticImageData;
  order?: order;
  variant?: SectionSideVariante;
}) => {
  const variantClasses = {
    default: 'border border-border p-1 shadow-2xl',
    secondary: '', 
  };

  return (
    <div className="px-3 py-8">
      <div className="container mx-auto px-4 lg:px-16 ">
        <main className="grid items-center grid-cols-1 gap-10 md:grid-cols-2 ">
          <div className={cn('', order ? `${order} justify-end ` : '')}>
            <div className="w-full flex-1 flex justify-center">
              <div className={cn('relative rounded-2xl', variantClasses[variant])}>
                <Image
                  src={image || '/placeholder.svg'}
                  alt={title || 'Image'} 
                  className="rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center text-center md:text-left md:items-start">
            {title && <div className="mt-1 text-3xl font-bold">{title}</div>}
            {description && (
              <div className="mt-2 text-lg text-muted-foreground">
                {description}
              </div>
            )}
            {children && <div className="mt-4">{children}</div>}
          </div>
        </main>
      </div>
    </div>
  );
};
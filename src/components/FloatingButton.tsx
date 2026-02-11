import { cn } from '@/utils/Helpers';

export const FloatingButton = (props: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn('fixed rounded-lg z-50 bottom-2 right-2 flex flex-col justify-center items-center gap-4', props.className)}>
    {props.children}
  </div>
);

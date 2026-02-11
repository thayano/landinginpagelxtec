'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@radix-ui/react-tooltip';
import { ChevronUp, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { FloatingButton } from '@/components/FloatingButton';
import { cn } from '@/utils/Helpers';

const Content = (props: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className={cn('flex size-12 cursor-pointer items-center justify-center rounded-lg opacity-60 transition-transform hover:scale-110 hover:opacity-100', props.className)}>
          {props.children}
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{props.title}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export const FloatingButtonTemplate = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300 || isVisible !== undefined) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);
  return (
    <TooltipProvider>
      <FloatingButton className="">
        <Link href="https://wa.me/556733261043?text=Olá, preciso de ajuda!" target="_blank" className="flex gap-2 text-white">
          <Content title="Presisa de ajuda?" className="bg-green-300">
            <MessageCircle />
          </Content>
        </Link>
        <Link href="#home" className="flex gap-2 text-white" onClick={scrollToTop}>
          <Content title="Voltar ao Início" className="bg-gray-800">
            <ChevronUp className="text-white" />
          </Content>
        </Link>
      </FloatingButton>
    </TooltipProvider>
  );
};

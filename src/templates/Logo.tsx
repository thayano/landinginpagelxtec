import Image from 'next/image';

import logo from '@/public/logo.png';

export const Logo = (props: {
  isTextHidden?: boolean;
}) => (
  <div className="flex w-32 items-center text-xl font-semibold">
    <Image alt="logo" src={logo} width={80} priority quality={70} placeholder="blur" blurDataURL={logo.src} sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw" />
    {!props.isTextHidden && 'Lxtec'}
  </div>
);

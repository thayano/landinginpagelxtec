import Image from 'next/image';

import logo from '@/public/logo.png';

export const Logo = (props: {
  isTextHidden?: boolean;
}) => (
  <div className="flex w-32 items-center text-xl font-semibold">
    <Image alt="logo" src={logo} width={80} />
    {!props.isTextHidden && 'Lxtec'}
  </div>
);

'use client';

import Link from 'next/link';

import { ToggleMenuButton } from '@/components/ToggleMenuButton';
import { useMenu } from '@/hooks/UseMenu';
import { cn } from '@/utils/Helpers';

export const CenteredMenu = (props: {
  logo: React.ReactNode;
  children: React.ReactNode;
  rightMenu?: React.ReactNode;
}) => {
  const { showMenu, handleToggleMenu } = useMenu();

  const navClass = cn('max-lg:w-full max-lg:bg-[#181818] max-lg:p-5', {
    'max-lg:hidden': !showMenu,
  });

  return (
    <div className="flex flex-wrap items-center justify-between ">
      <Link href="/">{props.logo}</Link>
      <div className="lg:hidden [&_button:hover]:opacity-100 [&_button]:opacity-80">
        <ToggleMenuButton onClick={handleToggleMenu} />
      </div>
      <nav className={cn('rounded-t max-lg:mt-2 flex', navClass)}>
        <ul className="flex gap-x-6 gap-y-1 text-lg max-lg:flex-col [&_a:hover]:opacity-100 [&_a]:opacity-80 max-lg:[&_a]:inline-block max-lg:[&_a]:w-full">
          {props.children}
        </ul>
        <div
          className={cn(
            'rounded-b max-lg:border-border',
            navClass,
          )}
        >
          { props.rightMenu && (
            <ul className="flex flex-row items-center gap-x-1.5 text-lg font-medium [&_li[data-fade]:hover]:opacity-100 [&_li[data-fade]]:opacity-80">
              {props.rightMenu}
            </ul>
          )}
        </div>
      </nav>
    </div>
  );
};

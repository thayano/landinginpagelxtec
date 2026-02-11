import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import type React from "react";

type MenuItemProps = {
  title : string
  children: React.ReactNode
}

export const MenuItem = ({ title, children } : MenuItemProps) => (
  <Popover>
    <PopoverTrigger asChild>
      <Button className='cursor-pointer'>{title} <ChevronDown /></Button>
    </PopoverTrigger>
    <PopoverContent className='w-full bg-white '>
      {children}
    </PopoverContent>
  </Popover>
);

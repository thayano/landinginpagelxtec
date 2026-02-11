'use client';
import { motion } from 'framer-motion';

export const CenteredHero = (props: {
  banner?: React.ReactNode;
  title: React.ReactNode;
  description: string;
  buttons?: React.ReactNode;
}) => (
  <>
    {props.banner && (
      <div className="text-center">{props.banner}</div>
    )}
    <div className="container relative z-[3] mt-8 px-4 text-center md:mt-24">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-5xl space-y-8"
      >
          {props.title}
        <p className="mx-auto py-4 text-gray-300 sm:text-xl md:px-8">
          {props.description}
        </p>
        <div className="flex justify-center space-x-4">
        </div>
        {props.buttons && (
          <div className="mt-8 flex justify-center gap-x-5 gap-y-3 max-sm:flex-col">
            {props.buttons}
          </div>
        )}
      </motion.div>
    </div>

  </>
);

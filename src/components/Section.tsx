import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerClassName?: string;
}

export default function Section({ children, className, id, containerClassName }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn('py-20 md:py-24 px-6 md:px-12 overflow-hidden', className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className={cn('w-full mx-auto', containerClassName)}
      >
        {children}
      </motion.div>
    </section>
  );
}

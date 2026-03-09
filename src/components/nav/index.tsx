import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import MenuButton from '@/components/nav/menuButton';
import React, { useState, useEffect } from 'react';
import NavLinks from '@/components/nav/NavLinks';

const links = [
  {
    title: 'home',
    href: '#hero',
    isSection: true
  },
  {
    title: 'about',
    href: '#about',
    isSection: true
  },
  {
    title: 'projects',
    href: '#projects',
    isSection: true
  },
  {
    title: 'linkedin',
    href: 'https://linkedin.com/in/ggeorgema',
    isSection: false
  },
  {
    title: 'github',
    href: 'https://github.com/itsgeorgema',
    isSection: false
  }
];

const menu = {
  open: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.4, 
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  },
  closed: {
    scale: 0.95,
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  }
};

export default function Menu({ inline = false }: { inline?: boolean }) {
  const [isActive, setIsActive] = useState(false);

  // Close menu on Escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isActive) {
        setIsActive(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isActive]);

  return (
    <div className={cn(
      'z-20',
      inline ? 'relative right-0 top-0' : 'fixed right-[32px] top-[24px] lg:right-[64px] lg:top-[36px]'
    )}>
      <motion.div
        className={cn('relative rounded-3xl bg-secondary', {
          'lg:top-[-25px right-[-15px] top-[-15px] h-[640px] w-[350px] sm:h-[650px] sm:w-[480px] lg:right-[-25px] ':
            isActive,
          'right-0 top-0 h-[40px] w-[100px] opacity-0': !isActive
        })}
        variants={menu}
        animate={isActive ? 'open' : 'closed'}
        initial="closed"
      >
        <AnimatePresence>
          {isActive && (
            <div className="box-border flex h-full flex-col justify-between p-[100px_40px_50px]">
              <NavLinks links={links} setIsActive={setIsActive} />
            </div>
          )}
        </AnimatePresence>
      </motion.div>
      <MenuButton
        isActive={isActive}
        toggleMenu={() => {
          setIsActive(!isActive);
        }}
      />
    </div>
  );
}

'use client';
import React, { PropsWithChildren, useEffect, useState } from 'react';
import {
  AnimatePresence
} from 'framer-motion';
import PreLoader from '@/components/animations/preLoader';

export default function RootTemplate({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = 'default';
      window.scrollTo(0, 0);
    }, 800);
  }, []);

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading && <PreLoader />}
      </AnimatePresence>
      <div className="relative z-10">
        {children}
      </div>
    </main>
  );
}

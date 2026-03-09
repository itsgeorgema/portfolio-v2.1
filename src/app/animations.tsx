'use client';
import React, { PropsWithChildren, useEffect } from 'react';

export default function Animations({ children }: PropsWithChildren<{}>) {
  useEffect(() => {
    (async () => {
      // @ts-ignore
      const LocomotiveScroll = (await import('locomotive-scroll')).default;
      const locomotiveScroll = new LocomotiveScroll();
      // Make it accessible globally so modal can stop/start it
      (window as any).locomotiveScroll = locomotiveScroll;
    })();
  }, []);

  return <div className="main">{children}</div>;
}

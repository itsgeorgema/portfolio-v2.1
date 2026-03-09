import React from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { MutableRefObject, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const greetingFirst = 'HI,';
const greetingSecond = "I'M";
const firstName = 'GEORGE';
const sentence3 = 'SNOWBOARDING IS MY PASSION';

function getRandomSpeed() {
  const randomDecimal = Math.random();
  return 0.8 + randomDecimal * (1.5 - 0.8);
}

function getRandomRotation() {
  return Math.random() * 60 - 30;
}

const animateLettersOnScroll = (containerRef: MutableRefObject<any>) => {
  const lettersContainer = containerRef.current;
  const letterElements = lettersContainer?.querySelectorAll('.letter');

  letterElements.forEach((letter: Element, index: number) => {
    // Set initial position to ensure consistent starting state
    gsap.set(letter, { y: 0, rotation: 0, opacity: 1 });
    
    // Limit the maximum downward movement to prevent overlap
    const maxDownwardMovement = window.innerHeight * 0.8; // 80% of viewport height
    
    gsap.to(letter, {
      y: (i, el) => {
        const speed = parseFloat(el.getAttribute('data-speed'));
        const calculatedY = (1 - speed) * ScrollTrigger.maxScroll(window);
        // Clamp movement to prevent going too far
        return Math.min(calculatedY, maxDownwardMovement);
      },
      ease: 'power2.out',
      duration: 0.8,
      scrollTrigger: {
        trigger: document.documentElement,
        start: 0,
        end: window.innerHeight,
        invalidateOnRefresh: true,
        scrub: 0.5,
        onUpdate: (self) => {
          // Hide letters that are getting close to the bottom of the hero section
          const heroSection = document.getElementById('hero');
          if (heroSection && letter instanceof HTMLElement) {
            const letterRect = letter.getBoundingClientRect();
            const heroRect = heroSection.getBoundingClientRect();
            const heroBottom = heroRect.bottom;
            
            // Hide letters when they get close to the hero section's bottom
            // Use a very small fade zone on mobile to reduce the hidden area further
            const fadeZone = window.innerWidth < 768 ? 8 : 50;
            if (letterRect.bottom > heroBottom - fadeZone) {
              gsap.to(letter, { opacity: 0, duration: 0.2 });
            } else {
              gsap.to(letter, { opacity: 1, duration: 0.2 });
            }
          }
        }
      },
      rotation: getRandomRotation()
    });
  });
};

function LetterDisplay({ word }: { word: string }) {
  return word.split('').map((letter, index) => (
    <div
      key={index}
      className="letter font-orbitron text-white text-7xl font-[600] xs:text-[104px] xs:leading-none md:text-[120px] lg:text-[168px] xl:text-[224px]"
      data-speed={0.8 + (index * 0.1) % 0.7} // Use index-based deterministic value
    >
      {letter}
    </div>
  ));
}

export function LetterCollision() {
  const containerRef = useRef(null);
  const arrowLetterRef = useRef<HTMLButtonElement | null>(null);
  const scrollAnimationRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    animateLettersOnScroll(containerRef);
    
    // Refresh ScrollTrigger after animations are set up
    ScrollTrigger.refresh();
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      const targetPosition = nextSection.offsetTop;
      
      // Kill any existing scroll animation
      if (scrollAnimationRef.current) {
        scrollAnimationRef.current.kill();
        scrollAnimationRef.current = null;
      }
      
      // Create new scroll animation
      scrollAnimationRef.current = gsap.to(window, {
        duration: 2.0,
        scrollTo: { 
          y: targetPosition,
          autoKill: false
        },
        ease: "power2.inOut",
        onComplete: () => {
          scrollAnimationRef.current = null;
        }
      });

      // Simple interruption handler using kill method
      const handleInterruption = () => {
        if (scrollAnimationRef.current) {
          scrollAnimationRef.current.kill();
          scrollAnimationRef.current = null;
          
          // Clean up listeners
          window.removeEventListener('wheel', handleInterruption);
          window.removeEventListener('touchmove', handleInterruption);
          window.removeEventListener('keydown', handleInterruption);
        }
      };

      // Listen for user interaction to interrupt
      window.addEventListener('wheel', handleInterruption, { once: true, passive: true });
      window.addEventListener('touchmove', handleInterruption, { once: true, passive: true });
      window.addEventListener('keydown', handleInterruption, { once: true, passive: true });
    }
  };

  return (
    <div ref={containerRef} className="scroll-smooth relative">
      <div className="mx-auto mt-16 flex h-screen w-full max-w-[1600px] flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-20">
        <div className="flex flex-wrap p-0">
          <LetterDisplay word={greetingFirst} />
          <div className="w-2 xs:w-4 sm:w-10"></div>
          <LetterDisplay word={greetingSecond} />
        </div>
        <div className="flex flex-wrap">
          <LetterDisplay word={firstName} />
        </div>
        {/* Scroll Indicator */}
        <div className="flex justify-center mt-8 w-full">
          <button
            ref={arrowLetterRef}
            className="letter pointer-events-auto focus:outline-none transform-gpu cursor-can-hover"
            data-speed={1.2} // Fixed value to avoid hydration mismatch
            onClick={scrollToNext}
          >
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                className="w-fit min-h-[70px] p-2 border-2 rounded-full border-gray-500 dark:border-white"
              >
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [0, 35], opacity: [1, 0] }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    repeat: Infinity,
                    repeatDelay: 0.5,
                  }}
                  className="w-4 h-4 rounded-full bg-gray-500 dark:bg-white"
                />
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap px-6 sm:px-10 md:px-14 lg:px-20">
        <LetterDisplay word={sentence3} />
      </div>
      {/* Add spacing after sentence3 to prevent overlap with next sections - further reduced on mobile */}
      <div className="h-[40vh] sm:h-[80vh] md:h-[150vh]"></div>
    </div>
  );
}

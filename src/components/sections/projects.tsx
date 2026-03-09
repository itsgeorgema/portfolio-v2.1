"use client";
import Image from "next/image";
import React, { useEffect, useRef, forwardRef } from "react";
import {
  Modal,
  ModalBody,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";
import projects, { Project, ProjectsLinks } from "@/data/projects";
import { gsap } from "gsap";

const ProjectsSection = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const animatedSetRef = useRef<Set<number>>(new Set());
  const isMobileRef = useRef<boolean>(false);

  useEffect(() => {
    // Only run on client side to avoid SSR issues
    if (typeof window === 'undefined') return;
    
    if (gridRef.current && cardsRef.current.length > 0) {
      // Determine viewport mode
      const computeIsMobile = () => (isMobileRef.current = window.innerWidth < 768);
      computeIsMobile();
      window.addEventListener('resize', computeIsMobile);
      // Set initial state for all cards
      cardsRef.current.forEach((card) => {
        if (card) {
          gsap.set(card, {
            opacity: 0,
            y: 60,
            scale: 0.95,
          });
        }
      });

      // Create intersection observer per card
      const cardObservers: IntersectionObserver[] = [];
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const cardObserver = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                if (isMobileRef.current) {
                  // Mobile: animate only the card that is in view
                  if (!animatedSetRef.current.has(index)) {
                    animatedSetRef.current.add(index);
                    gsap.to(entry.target, {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      duration: 0.6,
                      ease: "power3.out",
                    });
                  }
                } else {
                  // Desktop: animate row left-to-right for the row in view
                  const cols = 3; // md:grid-cols-3
                  const rowStart = Math.floor(index / cols) * cols;
                  for (let k = 0; k < cols; k++) {
                    const i = rowStart + k;
                    const el = cardsRef.current[i];
                    if (!el || animatedSetRef.current.has(i)) continue;
                    animatedSetRef.current.add(i);
                    gsap.to(el, {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      duration: 0.6,
                      ease: "power3.out",
                      delay: k * 0.15,
                    });
                  }
                }
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1, rootMargin: '0px 0px -15% 0px' }
        );
        cardObserver.observe(card);
        cardObservers.push(cardObserver);
      });

      return () => {
        cardObservers.forEach((obs) => obs.disconnect());
        window.removeEventListener('resize', computeIsMobile);
      };
    }
  }, []);

  return (
    <section id="projects" className="max-w-7xl mx-auto md:h-[130vh]">
      <Link href={"#projects"}>
        <h3 className="mb-16 text-center text-4xl font-bold text-white lg:text-5xl">
          Projects
        </h3>
      </Link>
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3">
        {projects.map((project, index) => (
          <Modall 
            key={project.src} 
            project={project} 
            index={index} 
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
};
const Modall = forwardRef<HTMLDivElement, { project: Project; index: number }>(
  ({ project, index }, ref) => {
    return (
      <div ref={ref} className="flex items-center justify-center p-4">
        <Modal>
          <ModalTrigger className="bg-transparent flex justify-center group/modal-btn w-full">
            <div
              className="relative w-full max-w-[460px] h-auto rounded-xl overflow-hidden border-2 border-transparent hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-[1.02] group"
              style={{ aspectRatio: "3/2" }}
            >
              {/* Animated gradient border effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-purple-500/10 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl" />
              
              <Image
                className="absolute w-full h-full top-0 left-0 object-cover object-center group-hover:scale-[1.05] transition-all duration-500 group-hover:brightness-110"
                src={project.src}
                alt={project.title}
                width={300}
                height={300}
              />
              <div className="absolute w-full h-1/2 bottom-0 left-0 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none group-hover:via-black/70 transition-all duration-300">
                <div className="flex flex-col h-full items-start justify-end p-6">
                  <div className="text-lg text-left group-hover:text-purple-400 transition-colors duration-300">{project.title}</div>
                  <div className="text-xs bg-white text-black rounded-lg w-fit px-2 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                    {project.category}
                  </div>
                </div>
              </div>
            </div>
          </ModalTrigger>
          <ModalBody className="border-2 border-purple-400 rounded-xl">
            <div className="p-3 pt-16 md:p-10 md:pt-10" style={{ minHeight: '100%', background: 'none', backgroundColor: 'transparent' }}>
              <ProjectContents project={project} />
            </div>
          </ModalBody>
        </Modal>
      </div>
    );
  }
);

Modall.displayName = "Modall";
export default ProjectsSection;

const ProjectContents = ({ project }: { project: Project }) => {
  const demoRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* Title */}
      <h4 className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
        {project.title}
      </h4>
      
      {/* Tech Stack - centered with captions below on mobile */}
      <div className="flex justify-center mb-8">
        <div className="flex flex-col md:flex-row md:gap-20 md:justify-center items-center w-full">
          {project.skills.frontend && project.skills.frontend.length > 0 && (
            <div className="flex flex-col items-center gap-2 text-3xl mb-8 w-full md:w-auto">
              <FloatingDock items={project.skills.frontend} />
              <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500 order-last">
                Frontend
              </p>
            </div>
          )}
          {project.skills.backend && project.skills.backend.length > 0 && (
            <div className="flex flex-col items-center gap-2 text-3xl mb-8 w-full md:w-auto">
              <FloatingDock items={project.skills.backend} />
              <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500 order-last">
                Backend
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Project thumbnail and description - responsive layout */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-start mb-8 w-full">
        {/* Project thumbnail */}
        <div className="flex-shrink-0 w-full lg:w-auto">
          <Image
            src={project.src}
            alt={project.title}
            width={1200}
            height={800}
            className="w-full lg:max-w-[600px] h-auto object-cover rounded-xl shadow-lg"
          />
        </div>
        
        {/* Project description and buttons */}
        <div className="flex-1 w-full min-w-0">
          <div className="mb-6">
            {project.content}
          </div>
          
          {/* Project Links */}
          <div className="w-full overflow-x-hidden">
            <ProjectsLinks
            live={project.live}
            repo={project.github}
            demo={project.demo}
            demoRef={demoRef}
            />
          </div>
        </div>
      </div>
      
      {/* Demo Video Section */}
      {project.demo && (
        <div ref={demoRef} className="mt-8">
          <h4 className="text-lg font-semibold text-neutral-600 dark:text-neutral-100 mb-4">
            Demo Video
          </h4>
          <div className="relative pt-[56.25%] rounded-lg overflow-hidden" style={{ position: 'relative' }}>
            <iframe
              src={project.demo?.replace('watch?v=', 'embed/')}
              title="Demo Video"
              className="absolute top-0 left-0 w-full h-full"
              style={{ position: 'absolute' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
};

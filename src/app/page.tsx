'use client';
import React, { useEffect, useRef, useState, forwardRef } from 'react';
import { LetterCollision } from '@/components/animations/textAnimations/scrollText';
import Hero from '@/components/home/hero';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import SpotifyTrackCard from '@/app/about/spotifyTrackCard';
import GitHubStatsCard from '@/app/about/githubStatsCard';
import Link from 'next/link';
import ProjectsSection from '@/components/sections/projects';
import Footer from '@/components/Footer';

type ExperienceItem = {
  title: string;
  company: string;
  url?: string;
  date: string;
  highlights: string[];
};

const experiences: ExperienceItem[] = [
  {
    title: 'Software Engineer Intern',
    company: 'IBM',
    url: 'https://www.ibm.com/',
    date: 'Jan. 2026 – May 2026',
    highlights: [
      'Built a React Native AI assistant for 7k+ users',
      'Engineered OAuth 2.0/OIDC auth in Go with OPA-based RBAC',
      'Proxied LLM routing with LiteLLM and ACP',
      'Automated microservice deployments to OpenShift via Terraform'
    ]
  },
  {
    title: 'Software Engineer Intern',
    company: 'Praxie AI',
    url: 'https://praxie.ai/',
    date: 'Apr. 2025 – Feb. 2026',
    highlights: [
      'Migrated backend from Firebase to Express.js on Google Cloud Run',
      'Built tournament and player features in React Native with PostGIS geo-indexing',
      'Executed a NoSQL to PostgreSQL migration'
    ]
  },
  {
    title: 'Webmaster/Lead Developer',
    company: 'Alpha Kappa Psi @ UCSD',
    url: 'https://akpsiatucsd.com',
    date: 'Dec. 2024 – Jan. 2026',
    highlights: [
      'Rebuilt chapter website with Next.js and Supabase',
      'Led developers using a Git-based agile workflow'
    ]
  },
  {
    title: 'Data Engineer Consultant',
    company: 'Solana Center for Environmental Innovation',
    date: 'Mar. 2025 – Jun. 2025',
    highlights: [
      'Built a Python ETL pipeline to process waste collection datasets',
      'Forecasted trends using SARIMA, Prophet, and XGBoost'
    ]
  }
];

function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Calculate which timeline item is closest to the center of the viewport
  useEffect(() => {
    if (experiences.length === 0) return;

    const calculateClosestItem = () => {
      const viewportHeight = window.innerHeight;
      const viewportCenter = viewportHeight / 2;

      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distance = Math.abs(itemCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      if (closestIndex !== activeIndex) {
        setActiveIndex(closestIndex);
      }
    };

    calculateClosestItem();
    window.addEventListener("scroll", calculateClosestItem);
    window.addEventListener("resize", calculateClosestItem);
    return () => {
      window.removeEventListener("scroll", calculateClosestItem);
      window.removeEventListener("resize", calculateClosestItem);
    };
  }, [activeIndex]);

  return (
    <div className="relative max-w-4xl mx-auto w-full">
      <h3 className="mb-16 text-center text-4xl font-bold text-white lg:text-5xl">
        Experience
      </h3>
      <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-purple-400/50 transform md:-translate-x-1/2 z-0" />
      <div className="space-y-12 relative">
        {experiences.map((experience, index) => (
          <TimelineItem
            key={index}
            experience={experience}
            index={index}
            isActive={index === activeIndex}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  experience: ExperienceItem;
  index: number;
  isActive: boolean;
}

const TimelineItem = forwardRef<HTMLDivElement, TimelineItemProps>(function TimelineItem(
  { experience, index, isActive },
  ref
) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      // Set initial state
      gsap.set(cardRef.current, {
        opacity: 0,
        y: 60,
        scale: 0.95,
      });

      // Create intersection observer for GSAP animation
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(entry.target, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                ease: "power3.out",
                delay: index * 0.1,
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(cardRef.current);
      return () => observer.disconnect();
    }
  }, [index]);

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row items-start md:items-center gap-4 ${
        index % 2 === 0 ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className={`flex-1 text-left`} ref={cardRef}>
        <div
          className={`${
            isActive
              ? "bg-[#1a1a1a] border-purple-400 border-2 scale-[1.02]"
              : "bg-[#1a1a1a] border-purple-400/40 border-2"
          } rounded-xl p-6 shadow-lg transition-all duration-300 relative z-20 text-white text-left`}
        >
          <h4 className="text-xl font-bold mb-2">{experience.title}</h4>
          <p className="text-lg font-semibold text-purple-400 mb-2">
            {experience.url ? (
              <a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {experience.company}
              </a>
            ) : (
              experience.company
            )}
          </p>
          <p className="text-sm text-gray-300 mb-4">{experience.date}</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm marker:text-gray-300 marker:font-extrabold">
            {experience.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center z-10">
        <div
          className={`w-8 h-8 rounded-full transition-colors duration-300 border-4 border-purple-400/50 ${
            isActive
              ? "bg-purple-600"
              : "bg-gray-700"
          }`}
        />
      </div>
      <div className="flex-1 hidden md:block"></div>
    </div>
  );
});

TimelineItem.displayName = "TimelineItem";

export default function Home() {
  const scrollContainerRef = useRef(null);
  const heroRef = useRef(null);
  const starsRef = useRef<HTMLDivElement>(null);
  
  

  useEffect(() => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollToPlugin);
    
    // Reset scroll position to top on page load/reload
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.body.scrollTop = 0; // For Safari
      document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    }
    
    // Animate stars
    if (!starsRef.current) return;
    gsap.to(starsRef.current?.children, {
      y: 'random(-20, 20)',
      x: 'random(-20, 20)',
      rotation: 'random(-360, 360)',
      duration: 3,
      ease: 'none',
      repeat: -1,
      yoyo: true,
      stagger: 0.1
    });
  }, []);

  return (
      <div ref={scrollContainerRef}>
        {/* Hero Section */}
        <div id="hero" ref={heroRef} className="relative pb-[32vh] sm:pb-[56vh] md:pb-[80vh] overflow-hidden">
          <Hero />
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            <LetterCollision />
          </div>
        </div>

        {/* About Section */}
        <div id="about" className="relative overflow-hidden">
          <div className="relative min-h-screen">
            <div ref={starsRef} />

            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              
              {/* About Summary Section */}
              <div className="mb-20">
                <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16 mb-12">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    <Image
                      src="/images/profile.jpeg"
                      alt="George Ma"
                      width={340}
                      height={340}
                      className="rounded-xl object-cover shadow-2xl"
                    />
                  </div>

                  {/* About Text */}
                  <div className="flex-1 space-y-6 text-white">
                    <h2 className="text-4xl font-bold text-white mb-6">
                      Hi, I&apos;m George <span className="inline-block animate-wave">👋</span>
                    </h2>
                    
                    <p className="text-lg leading-relaxed sm:text-xl">
                      I&apos;m a Computer Science student at UCSD with extensive experience in full-stack dev, DevOps/Cloud infrastructure, and Machine Learning/data engineering. I currently work as a Software Engineer Intern at <span className="font-semibold underline text-purple-400">IBM</span>.
                    </p>

                    <p className="text-lg leading-relaxed sm:text-xl">
                      In my free time, I enjoy snowboarding, rock climbing, hiking, and playing basketball and guitar. I&apos;m also an avid fan of the Lakers and McDonald&apos;s.
                    </p>

                    {/* Music + GitHub Stats Section */}
                    <div className="pt-4">
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="w-full max-w-sm mx-auto sm:max-w-full">
                        <GitHubStatsCard />
                        </div>
                        <div className="w-full max-w-sm mx-auto sm:max-w-full">
                        <SpotifyTrackCard />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* Experience Timeline */}
              <ExperienceTimeline />

              
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <ProjectsSection />
        
        {/* Footer */}
        <Footer />
      </div>
  );
}

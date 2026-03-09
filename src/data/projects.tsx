import { TypographyP } from "@/components/ui/typography";
import { FaAws, FaJava, FaCode, FaGithub, FaPlay } from "react-icons/fa";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiDocker,
  SiExpress,
  SiGreensock,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiHtml5,
  SiJavascript,
  SiVite,
  SiNvidia,
  SiOpenai,
  SiPytorch,
  SiPostgresql,
  SiPython,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiWebgl,
  SiYaml,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

export const ProjectsLinks = ({ live, repo, demo, demoRef }: { live?: string; repo?: string; demo?: string; demoRef: React.RefObject<HTMLDivElement | null> }) => {
  const safeLive = (live || "").trim() || undefined;
  const safeRepo = (repo || "").trim() || undefined;
  const safeDemo = (demo || "").trim() || undefined;
  
  const scrollToDemo = () => {
    if (demoRef.current) {
      demoRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <div className="flex flex-row flex-wrap items-center justify-start gap-x-1 sm:gap-x-3 gap-y-3 my-3 mb-8 w-full">
      {safeLive && (
        <Link
          className="cursor-can-hover"
          rel="noopener"
          target="_new"
          href={safeLive}
        >
          <button className="px-4 py-2 sm:px-6 sm:py-3 rounded-lg border text-base sm:text-sm hover:scale-105 transition duration-200 ease-out flex items-center gap-1.5 sm:gap-2 bg-violet-600 text-white border-violet-700 hover:bg-violet-700 dark:bg-violet-500 dark:border-violet-400 shadow-sm rounded-xl max-w-full">
            <FaCode className="w-4 h-4" />
            <span className="hidden sm:inline">Visit Website</span>
            <span className="sm:hidden">Website</span>
          </button>
        </Link>
      )}
      {safeRepo && (
        <Link
          className="cursor-can-hover"
          rel="noopener"
          target="_new"
          href={safeRepo}
        >
          <button className="px-4 py-2 sm:px-6 sm:py-3 rounded-lg border rounded-xl text-base sm:text-sm hover:scale-105 transition duration-200 ease-out flex items-center gap-1.5 sm:gap-2 bg-gray-900 text-white border-gray-900 hover:bg-black dark:bg-neutral-800 dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-700 shadow-sm max-w-full">
            <FaGithub className="w-4 h-4" />
            <span className="hidden sm:inline">View Code</span>
            <span className="sm:hidden">Code</span>
          </button>
        </Link>
      )}
      {safeDemo && (
        <button 
          onClick={scrollToDemo}
          className="px-4 py-2 sm:px-6 sm:py-3 rounded-lg border rounded-xl text-base sm:text-sm hover:scale-105 transition duration-200 ease-out flex items-center gap-1.5 sm:gap-2 bg-transparent text-purple-700 border-purple-600 hover:bg-purple-50 dark:text-purple-300 dark:border-purple-500 dark:hover:bg-purple-900/30 cursor-can-hover max-w-full"
        >
          <FaPlay className="w-4 h-4" />
          <span className="hidden sm:inline">Watch Demo</span>
          <span className="sm:hidden">Demo</span>
        </button>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "purple-600",
    icon: <RiNextjsFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "purple-600",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "purple-600",
    icon: <SiPython />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "purple-600",
    icon: <SiPostgresql />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "purple-600",
    icon: <SiExpress />,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "purple-600",
    icon: <FaJava />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "purple-600",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "purple-600",
    icon: <SiDocker />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "purple-600",
    icon: <SiFirebase />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "purple-600",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "purple-600",
    icon: <SiTypescript />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "purple-600",
    icon: <RiReactjsFill />,
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "purple-600",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "purple-600",
    icon: <SiSupabase />,
  },
  flask: {
    title: "Flask",
    bg: "black",
    fg: "purple-600",
    icon: <SiFlask />,
  },
  pytorch: {
    title: "PyTorch",
    bg: "black",
    fg: "purple-600",
    icon: <SiPytorch />,
  },
  threejs: {
    title: "Three.js",
    bg: "black",
    fg: "purple-600",
    icon: <SiThreedotjs />,
  },
  webgl: {
    title: "WebGL",
    bg: "black",
    fg: "purple-600",
    icon: <SiWebgl />,
  },
  aws: {
    title: "AWS",
    bg: "black",
    fg: "purple-600",
    icon: <FaAws />,
  },
  cuda: {
    title: "CUDA",
    bg: "black",
    fg: "purple-600",
    icon: <SiNvidia />,
  },
  html: {
    title: "HTML",
    bg: "black",
    fg: "purple-600",
    icon: <SiHtml5 />,
  },
  scikitlearn: {
    title: "Scikit-learn",
    bg: "black",
    fg: "purple-600",
    icon: <SiScikitlearn />,
  },
  fastapi: {
    title: "FastAPI",
    bg: "black",
    fg: "purple-600",
    icon: <SiFastapi />,
  },
  greensock: {
    title: "GSAP",
    bg: "black",
    fg: "purple-600",
    icon: <SiGreensock />,
  },
  yaml: {
    title: "YAML",
    bg: "black",
    fg: "purple-600",
    icon: <SiYaml />,
  },
  githubActions: {
    title: "GitHub Actions",
    bg: "black",
    fg: "white",
    icon: <FaGithub />,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "purple-600",
    icon: <SiOpenai />,
  },
  vite: {
    title: "Vite",
    bg: "black",
    fg: "white",
    icon: <SiVite />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend?: Skill[]; backend?: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
  demo?: string;
};
const projects: Project[] = [
  {
    id: "spotify-mood-player",
    category: "Music Categorization",
    title: "Spotify Mood Player",
    src: "/assets/projects-screenshots/spotify-mood-player/landing.png",
    screenshots: ["landing.png"],
    live: "https://spotify-mood-player.vercel.app/",
    github: "https://github.com/itsgeorgema/spotify-mood-player",
    demo: "https://www.youtube.com/watch?v=Iloqfjgzkps",
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react,  PROJECT_SKILLS.vite, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.flask, PROJECT_SKILLS.openai, PROJECT_SKILLS.docker, PROJECT_SKILLS.aws, PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A React app that uses AI to categorize and play songs based on a user&apos;s selected mood through their Spotify account.
          </TypographyP>
        </div>
      );
    },
  },
  {
    id: "pokemon-generator",
    category: "Deep Learning",
    title: "Pokemon Generator",
    src: "/assets/projects-screenshots/pokemon-generator/landing.png",
    screenshots: ["landing.png"],
    live: "https://original-pokemon-generator-project.fly.dev/",
    github: "https://github.com/itsgeorgema/Pokemon-Generator",
    demo: "https://www.youtube.com/watch?v=SFcy8QjVgsY",
    skills: {
      frontend: [PROJECT_SKILLS.tailwind, PROJECT_SKILLS.html],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.flask, PROJECT_SKILLS.pytorch, PROJECT_SKILLS.cuda, PROJECT_SKILLS.scikitlearn, PROJECT_SKILLS.docker, PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A Flask app that generates Pokemon images and stats using a PyTorch Conditional GAN.
          </TypographyP>
        </div>
      );
    },
  },
  {
    id: "watchdog",
    category: "Code Review Automation",
    title: "Watchdog",
    src: "/assets/projects-screenshots/watchdog/landing.png",
    screenshots: ["landing.png"],
    github: "https://github.com/itsgeorgema/watchdog",
    demo: "https://www.youtube.com/watch?v=SPpE-DwsTb8",
    skills: {
      backend: [PROJECT_SKILLS.yaml, PROJECT_SKILLS.githubActions, PROJECT_SKILLS.python, PROJECT_SKILLS.fastapi, PROJECT_SKILLS.ts, PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.aws, PROJECT_SKILLS.docker, PROJECT_SKILLS.openai],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            AI-powered CI/CD automation for PR reviews, linting, formatting, and security checks.
          </TypographyP>
        </div>
      );
    },
  },
  {
    id: "ucsd-akpsi-website",
    category: "Chapter Website",
    title: "UCSD Alpha Kappa Psi Website",
    src: "/assets/projects-screenshots/ucsd-akpsi-website/landing.png",
    screenshots: ["landing.png"],
    live: "https://akpsiucsd.com/",
    github: "https://github.com/itsgeorgema/ucsd-akpsi-website",
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.next, PROJECT_SKILLS.ts, PROJECT_SKILLS.node, PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A Next.js website that serves as the official website for UCSD Alpha Kappa Psi.
          </TypographyP>
        </div>
      );
    },
  },
  {
    id: "text-based-adventure-game",
    category: "CLI-Based Game",
    title: "Text-Based Adventure Game",
    src: "/assets/projects-screenshots/text-based-adventure-game/landing.png",
    screenshots: ["landing.png"],
    github: "https://github.com/itsgeorgema/text-based-adventure-game",
    demo: "https://www.youtube.com/watch?v=PNoRD2KLa6k",
    skills: {
      backend: [PROJECT_SKILLS.java],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A museum heist adventure game inspired by Zork that allows users to play through the CLI.
          </TypographyP>
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Portfolio",
    title: "This Portfolio",
    src: "/assets/projects-screenshots/portfolio/landing.png",
    screenshots: ["landing.png"],
    live: "https://georgema.vercel.app/",
    github: "https://github.com/itsgeorgema/portfolio",
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.ts, PROJECT_SKILLS.greensock, PROJECT_SKILLS.framerMotion, PROJECT_SKILLS.threejs, PROJECT_SKILLS.webgl],
      backend: [PROJECT_SKILLS.next, PROJECT_SKILLS.node, PROJECT_SKILLS.ts],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A Next.js, Three.js, GSAP, and WebGL portfolio website.
          </TypographyP>
        </div>
      );
    },
  },
  {
    id: "nba-draft-hub",
    category: "Data",
    title: "NBA Draft Hub",
    src: "/assets/projects-screenshots/nba-draft-hub/landing.png",
    screenshots: ["landing.png"],
    live: "https://nba-draft-hub-six.vercel.app/",
    github: "https://github.com/itsgeorgema/nba-draft-hub",
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.vite],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A React website that displays comprehensive data and stats on the 2025 NBA Draft Class.
          </TypographyP>
        </div>
      );
    },
  },
];
export default projects;

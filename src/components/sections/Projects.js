'use client';

import ProjectCard from '../ProjectCard';
import FadeIn, { FadeInStagger, FadeInItem } from '../FadeIn';

const PROJECTS = [
  {
    id: 1,
    title: 'Melodies',
    description:
      'A fully responsive, feature-rich personal music player built with pure HTML, CSS, and JavaScript — zero frameworks, zero dependencies. Designed with a dark pink/purple aesthetic inspired by modern streaming platforms.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/melodies.png',
    github: 'https://github.com/rayrajat/melodies-music-app',
    live: 'https://melodies-mauve.vercel.app/',
  },
  {
    id: 2,
    title: 'ShopEase',
    description:
      'A modern and responsive web application built with vanilla HTML, CSS, and JavaScript. Features a clean UI, responsive layouts, and interactive elements without external frameworks.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/shopease.png',
    github: 'https://github.com/rayrajat/vercel-test',
    live: 'https://vercel-test-three-beryl.vercel.app/',
  },
  {
    id: 3,
    title: 'Home Price Predictor',
    description:
      'Multiple Linear Regression model to estimate residential property prices in Delhi based on area, BHK, bathrooms, locality, and furnishing status — sourced from MagicBricks listings.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    image: '/projects/HomePriceprediction.png',
    github: 'https://github.com/rayrajat/machine-learning-projects/tree/main/Linear-regression/multiple-linear-regression/home-priceprediction',
    live: null,
  },
  {
    id: 4,
    title: 'MindShell',
    description:
      'A feature-rich terminal application in Java with mathematical utilities, number theory tools, and memory-based computations — available in both CLI and Swing GUI versions.',
    tech: ['Java', 'Swing'],
    image: '/projects/mindshellgui.png',
    github: 'https://github.com/rayrajat/MindShell',
    live: null,
  },
  {
    id: 5,
    title: 'Mental Health Predictor',
    description:
      'Predicts mood category of a student based on demographic and academic data, then provides personalized wellness activity recommendations to help manage stress.',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Streamlit', 'Pandas'],
    image: '/projects/Mentalhealthpredicter.png',
    github: 'https://github.com/rayrajat/Personalized-Mental-Health-Wellness-Recommender',
    live: null,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-20 bg-gray-50 dark:bg-gray-950"
      aria-labelledby="projects-heading"
    >
      <div className="absolute left-0 top-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />
      <div className="absolute right-0 bottom-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" />
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <p className="text-blue-500 font-medium mb-2 text-sm uppercase tracking-widest">
              Portfolio
            </p>
            <h2
              id="projects-heading"
              className="text-5xl font-bold"
            >
              Featured Projects
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">
              A collection of projects I've built across web, data science, and systems programming.
            </p>
          </div>
        </FadeIn>

        {/* Cards grid — staggered */}
        <FadeInStagger stagger={0.12} className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <FadeInItem key={project.id} direction="up">
              <ProjectCard {...project} />
            </FadeInItem>
          ))}
        </FadeInStagger>

      </div>
    </section>
  );
}
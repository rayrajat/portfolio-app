'use client';

import Image from 'next/image';

/**
 * ProjectCard
 *
 * Props:
 *   title        – project name
 *   description  – short description
 *   tech         – string[] of technology names  e.g. ['Next.js', 'Tailwind']
 *   image        – image src path
 *   github       – GitHub URL (optional)
 *   live         – Live demo URL (optional)
 */
export default function ProjectCard({
  title,
  description,
  tech = [],
  image,
  github,
  live,
}) {
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col">

      {/* Image */}
      {image ? (
        <div className="relative w-full h-48 overflow-hidden">
          <Image
            src={image}
            alt={`${title} preview`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center">
          <span className="text-4xl opacity-30">📁</span>
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
          {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Tech badges */}
        {tech.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        {(live || github) && (
          <div className="flex gap-3 mt-auto">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium transition-all duration-200"
              >
                Live Demo
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-2 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800 active:scale-95 text-gray-700 dark:text-gray-300 text-sm font-medium transition-all duration-200"
              >
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
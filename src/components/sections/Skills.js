'use client';

import SkillBadge from '../SkillBadge';

const SKILL_CATEGORIES = [
  {
    id: 'Languages',
    title: 'Programming Languages',
    icon: '🖥️',
    variant: 'primary',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'Java', icon: '☕' },
      { name: 'C', icon: '🎨' },
      { name: 'JavaScript', icon: '🎨' },
   
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    icon: '🖥️',
    variant: 'primary',
    skills: [
      { name: 'Next.js', icon: '▲' },
      { name: 'Tailwind CSS', icon: '🎨' },
      { name: 'Django', icon: '🚂' },
      { name: 'Django REST Framework ', icon: '🔗' },
    ],
  },
 
  {
    id: 'database',
    title: 'Database',
    icon: '🗄️',
    variant: 'accent',
    skills: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MySQL', icon: '🐘' },
      { name: 'Prisma', icon: '💎' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    icon: '🛠️',
    variant: 'default',
    skills: [
      { name: 'Git', icon: '🔀' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'Figma', icon: '🎭' },
      { name: 'Docker', icon: '🐳' },
    ],
  },
  {
    id: 'AI/ML',
    title: 'AI & Machine Learning',
    icon: '🤖',
    variant: 'default',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'Pandas', icon: '📊' },
      { name: 'Generative AI', icon: '🤖' },
      { name: 'Scikit-learn', icon: '📊' },
    ],
      
    
  },

   {
    id: 'Core_Competencies',
    title: 'Core Competencies',
    icon: '🤖',
    variant: 'default',
    skills: [
      { name: 'Data Structures & Algorithms', icon: '🐍'},
      { name: 'Object-Oriented Programming', icon: '🎨' },
      { name: 'Machine Learning', icon: '🎨' },
      { name: 'Database Administration', icon: '🤖' },
      
    ],
      
    
  },


];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden"
      aria-labelledby="skills-heading"
    >
      {/* Background Effects */}
      <div className="absolute left-0 top-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />

      <div className="absolute right-0 bottom-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <div className="flex justify-center mb-4">
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </div>

          <h2
            id="skills-heading"
            className="text-5xl font-bold"
          >
            Tech Stack
          </h2>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to build modern,
            scalable and responsive web applications.
          </p>

        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col gap-5 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              {/* Header */}
              <div className="flex justify-between items-center">

                <div className="flex items-center gap-2">
                  <span className="text-2xl">
                    {category.icon}
                  </span>

                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {category.title}
                  </h4>
                </div>

                <span
                  className="px-2 py-1 text-xs rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400"
                >
                  {category.skills.length}
                </span>

              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillBadge
                    key={skill.name}
                    skill={skill.name}
                    icon={skill.icon}
                    variant={category.variant}
                    size="sm"
                  />
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
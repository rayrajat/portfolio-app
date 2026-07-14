'use client';

import SkillBadge from '../SkillBadge';

const EXPERTISE_CATEGORIES = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    icon: '🚀',
    items: [
      'Responsive Web Apps',
      'Frontend Development',
      'Backend APIs',
      'Database Integration',
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    icon: '🤖',
    items: [
      'Machine Learning',
      'Python',
      'Data Analysis',
      'Generative AI',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    icon: '⚙️',
    items: [
      'Git & GitHub',
      'CI/CD Basics',
      'Deployment',
      'Version Control',
    ],
  },
  {
    id: 'teamwork',
    title: 'Team Collaboration',
    icon: '🤝',
    items: [
      'Problem Solving',
      'Communication',
      'Agile Workflow',
      'Project Management',
    ],
  },
];
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 dark:bg-slate-950 bg-white dark:bg-gray-900"
      aria-labelledby="about-heading"
    >
      <div className="absolute left-0 top-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />
      <div className="absolute right-0 bottom-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" />
      <div className="max-w-5xl mx-auto px-6">
        <h2
          id="about-heading"
          className="text-4xl font-bold text-center mb-12"
        >
          About Me
        </h2>

        {/* Intro */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Computer Science Engineering student with a strong interest in Full-Stack Development, 
            AI/ML, and Generative AI.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
            Experienced in building modern web applications and data-driven solutions, 
            with a focus on clean architecture, continuous learning, and practical problem-solving. 
            Passionate about creating meaningful technology and collaborating with others to build impactful products.
          </p>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-2xl font-semibold text-center mb-8">
            My Expertise
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EXPERTISE_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200 dark:border-slate-800 rounded-3xl p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">
                      {category.icon}
                    </span>

                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </h4>
                  </div>

                  <div className="space-y-3">
                    {category.items.map((item) => (
                      <div
                        key={item}
                        className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
                      >
                        <span className="text-blue-500">•</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
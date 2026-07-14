'use client';

import { useState } from 'react';

const WORK_EXPERIENCE = [
  
  {
    role: 'Web Developer',
    company: 'Cyberpeacecorps:Kiit Chapter',
    duration: 'Jan 2026 - Present',
    points: [
      'Built responsive interfaces with React and Tailwind CSS.',
      'Worked closely with designers for pixel-perfect implementation.',
      'Built and deployed Music player web application using React and Tailwind CSS.',
    ],
    skills: ['React', 'Tailwind', 'Redux', 'Git', 'CI/CD','Github','Nextjs','Django'],
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Computer Science Engineering',
    institution: 'Kalinga Institute of Industrial Technology, Bhubaneswar',
    duration: '2024-2028',
    points: [
      'Ongoing (CGPA 8.0/10.0).',
      'Focused on Data Structures and Algorithms.',
      'Built Multiple full-stack application projects,Trained Models in college journey.',
    ],
    skills: ['DSA', 'Web Development', 'Databases','Oops','ML'],
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'St. Xavier’s School, Bhiwadi',
    duration: '2022 - 2024',
    points: [
      'Science stream with Computer Science.',
      'Participated in coding competitions.',
      'Built first static websites using HTML & CSS.',
      'Built first AI based chatbot with Python and basic AI concepts.',
    ],
    skills: ['HTML', 'CSS', 'Computer Science','Python','AI Basics'],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState('work');

  const tabs = [
    { id: 'work', label: 'Work Experience' },
    { id: 'education', label: 'Education' },
  ];

  const data =
    activeTab === 'work'
      ? WORK_EXPERIENCE
      : EDUCATION;

  return (
    <section id="experience" className="py-24 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-0 top-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />
      <div className="absolute right-0 bottom-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Experience & Education
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-400">
            My professional and academic journey.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 dark:bg-slate-800 p-2 rounded-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-6 py-3 rounded-full transition-all
                  ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 dark:text-gray-400'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">

          {data.map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200 dark:border-slate-800 hover:-translate-y-1 hover:shadow-xl transition-all"
            >
              <div className="flex justify-between items-start flex-wrap gap-4">

                <div>
                  <h3 className="text-2xl font-bold">
                    {item.role || item.degree}
                  </h3>

                  <p className="text-blue-500 font-medium mt-1">
                    {item.company || item.institution}
                  </p>
                </div>

                <span
                  className="px-4 py-2 rounded-full text-sm bg-blue-100 dark:bg-slate-800"
                >
                  {item.duration}
                </span>

              </div>

              <ul className="mt-6 space-y-3 text-gray-600 dark:text-gray-400">
                {item.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 mt-6">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-blue-50 dark:bg-slate-800 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
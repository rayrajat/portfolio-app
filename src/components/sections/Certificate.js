'use client';


import CertificateCard from '../CertificateCard';
import FadeIn, {
  FadeInStagger,
  FadeInItem,
} from '../FadeIn';

const CERTIFICATES = [
  {
    id: 1,
    title: 'MLzoomcamp: Machine Learning Course',
    issuer: 'DataTalks.Club',
    date: 'February 2026',
    image: '/certificates/ml.png',
    credential: '/certificates/ml_certificate.pdf',
  },
  {
    id: 2,
    title: 'Langchain Mastery: Building AI Agents',
    issuer: 'Langchain Academy',
    date: 'December 2025',
    image: '/certificates/langchain.png',
    credential: '/certificates/langchain.pdf',
  },


];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="relative overflow-hidden py-20 bg-gray-50 dark:bg-gray-950"
      aria-labelledby="certificates-heading"
    >
      {/* Background Glow */}
  <div className="absolute left-0 top-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />
  <div className="absolute right-0 bottom-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" />
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn direction="up">
          <div className="text-center mb-16">

            <p className="text-blue-500 font-medium mb-2 text-sm uppercase tracking-widest">
              Achievements
            </p>

            <h2
              id="certificates-heading"
              className="text-5xl font-bold"
            >
              Certifications
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">
              Certifications and credentials earned through
              continuous learning and professional development.
            </p>

          </div>
        </FadeIn>

        <FadeInStagger
          stagger={0.12}
          className="grid md:grid-cols-2 gap-8"
        >
          {CERTIFICATES.map((certificate) => (
            <FadeInItem
              key={certificate.id}
              direction="up"
            >
              <CertificateCard {...certificate} />
            </FadeInItem>
          ))}
        </FadeInStagger>

      </div>
    </section>
  );
}
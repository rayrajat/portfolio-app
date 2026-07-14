'use client';

import Image from 'next/image';

export default function CertificateCard({
  title,
  issuer,
  date,
  image,
  credential,
}) {
  return (
    <div
      className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-slate-800 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
    >
      {/* Certificate Preview */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-blue-500 font-medium">
          {issuer}
        </p>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {date}
        </p>

        <a
          href={credential}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl transition"
        >
          View Certificate
        </a>

      </div>
    </div>
  );
}
'use client';

import React from 'react';
import SectionHeading from './section-heading';
import { motion } from 'framer-motion';
import { useSectionInView } from '@/lib/hooks';

export default function About() {
  const { ref } = useSectionInView('About');

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        Hello, I'm <span className="font-medium">Modak Verma</span>, a Computer
        Science postgraduate student and software developer with a strong
        foundation in problem-solving and system design. I enjoy building
        reliable, scalable applications and working across both frontend and
        backend technologies.
      </p>

      <p className="mb-3">
        My primary expertise lies in{' '}
        <span className="font-medium">
          React, Next.js, Node.js, FastAPI, and PostgreSQL
        </span>
        , with hands-on experience in Docker and cloud-based deployments. I also
        work extensively with{' '}
        <span className="font-medium">Python and C++</span> and have a growing
        focus on{' '}
        <span className="font-medium">
          Machine Learning and Computer Vision
        </span>
        .
      </p>
    </motion.section>
  );
}

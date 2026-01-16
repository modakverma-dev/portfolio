import React from 'react';
import { CgWorkAlt } from 'react-icons/cg';
import { FaReact } from 'react-icons/fa';
import { LuGraduationCap } from 'react-icons/lu';
import facerecog from '@/public/facerecog.png';
import deepfake from '@/public/deepfake.png';
import raytracer from '@/public/raytracer.png';

export const links = [
  {
    name: 'Home',
    hash: '#home',
  },
  {
    name: 'About',
    hash: '#about',
  },
  {
    name: 'Projects',
    hash: '#projects',
  },
  {
    name: 'Skills',
    hash: '#skills',
  },
  {
    name: 'Experience',
    hash: '#experience',
  },
  {
    name: 'Contact',
    hash: '#contact',
  },
] as const;

export const experiencesData = [
  {
    title: 'M.Tech (CSE)',
    location: 'Dr B R Ambedkar National Institute of Technology, Jalandhar',
    description:
      'Currently pursuing M.Tech in Computer Science with a CGPA of 9.45. Focus areas include Machine Learning, Software Design, and advanced Computer Science fundamentals.',
    icon: React.createElement(LuGraduationCap),
    date: '2025 – Present',
  },
  {
    title: 'Software Developer',
    location: 'Tunica Tech, Solan, HP',
    description:
      'Worked on 5+ client and internal projects using Next.js, React Native, and Docker. Collaborated in Agile teams, contributing to feature development, technical research, and production-ready implementations.',
    icon: React.createElement(FaReact),
    date: 'Jan 2024 – Nov 2024',
  },
  {
    title: 'Frontend Developer',
    location: 'Tcipher Technologies (Remote)',
    description:
      'Built and enhanced frontend modules using React and integrated APIs. Optimized company website, achieving ~35% improvement in page load speed through code splitting, asset optimization, and SEO best practices.',
    icon: React.createElement(CgWorkAlt),
    date: 'Mar 2023 – Jan 2024',
  },
  {
    title: 'B.Tech (CSE)',
    location: 'University Institute of Technology, HPU, Shimla',
    description:
      'Completed B.Tech in Computer Science with an 8.79 CGPA. Built strong foundations in DSA, OOPs, Operating Systems, and Software Engineering.',
    icon: React.createElement(LuGraduationCap),
    date: '2020 – 2024',
  },
] as const;

export const projectsData = [
  {
    title: 'Ray Tracer',
    description:
      'Implemented a functional ray tracer in C++ to render basic 3D scenes with spheres and materials. Built ray–sphere intersection logic, basic shading models, anti-aliasing, and random scene generation for improved visual realism and robustness.',
    tags: ['C++', 'OOPs', 'Computer Graphics', 'Maths', 'Rendering'],
    imageUrl: raytracer,
    url: 'https://github.com/modakverma-dev/RayTracer',
  },
  {
    title: 'Deepfake Video Detection',
    description:
      'Built a CNN–LSTM based deepfake detection pipeline using a pretrained ResNeXt-50 for frame-level feature extraction and LSTM for temporal modeling. Achieved 91.19% accuracy with a validation loss of 0.268 using Adam optimizer and cross-entropy loss.',
    tags: [
      'Python',
      'PyTorch',
      'CNN-LSTM',
      'ResNeXt-50',
      'Deep Learning',
      'Computer Vision',
    ],
    imageUrl: deepfake,
    url: 'https://github.com/modakverma-dev/deepfake-backend/blob/master/notebook/deepfake.ipynb',
  },
  {
    title: 'ResNet Face Recognition System',
    description:
      'Developed a face recognition–based attendance system using FastAPI and OpenCV with a React.js frontend. Used a pretrained ResNet (dlib) model to extract 128-D facial embeddings and perform identity matching via Euclidean distance. Containerized services using Docker.',
    tags: [
      'Python',
      'FastAPI',
      'React',
      'OpenCV',
      'ResNet',
      'Docker',
      'Computer Vision',
    ],
    imageUrl: facerecog,
    url: 'https://github.com/modakverma-dev/ResNet-FaceRecognition',
  },
] as const;

export const skillsData = [
  // Languages
  'C++',
  'Python',
  'JavaScript',
  'TypeScript',
  'SQL',

  // Frontend
  'React',
  'React Native',
  'Next.js',
  'Tailwind CSS',

  // Backend
  'Node.js',
  'FastAPI',
  'Express.js',

  // Databases
  'PostgreSQL',
  'MongoDB',
  'Redis',

  // ML / CV
  'PyTorch',
  'Deep Learning',
  'Computer Vision',

  // DevOps & Tools
  'Docker',
  'Git',
  'AWS',

  // CS Fundamentals
  'DSA',
  'OOPs',
  'Operating Systems',
] as const;

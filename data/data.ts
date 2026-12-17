import { url } from 'inspector';
import IconReact from '@/components/icons/React';
import IconBrandJavascript from '@/components/icons/JavaScript';
import { Icon } from 'next/dist/lib/metadata/types/metadata-types';

// TODO: Add sell online project
// TODO: Add new articles
// TODO: Update favicon

export const ProjectsData = [
  {
    title: 'Posiboo',
    description:
      'A PDF generation API that allows developers to create documents from JSON data and HTML templates. It supports background processing and file storage, making it easier to integrate document generation into existing applications.',
    technologies: ['NestJS', 'TypeScript', 'PostgreSQL', 'BullMQ'],
    image: '/logos/posiboo.png',
    url: 'https://posiboo.com'
  },
  {
    title: 'Tenaar',
    description:
      'A property management application that helps property managers and landlords manage rental properties, tenant records, rent payments and maintenance requests from a single platform.',
    technologies: ['Next.js', 'PostgreSQL'],
    image: '/logos/tenaar.png',
    url: 'https://tenaar.com'
  },
  {
    title: 'Brains',
    description:
      'A learning and revision platform that helps students master academic subjects through interactive quizzes, flashcards, detailed explanations and gamified learning. Currently used by 19+ students from the School of Computing at Nkumba University, with content across more than 12 subjects.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    image: '/logos/brains.png',
    url: 'https://cs-brains.vercel.app/',
    caseStudyUrl: '/blog/brains-case-study',
    metrics: ['19+ Students', '12+ Subjects'],
    featured: true
  },
  {
    title: 'Pepa',
    description:
      'A content management platform that allows developers to add blogging functionality to their applications without building a publishing system from scratch. Pepa also powers the blog on this website.',
    technologies: ['Next.js', 'PostgreSQL'],
    image: '',
    url: 'https://pepa.dev'
  },
  {
    title: 'Sorting Algorithms Visualizer',
    description:
      'An interactive application that helps users understand sorting algorithms by visualizing how data is rearranged at each step. It includes bubble sort, selection sort, insertion sort, merge sort and quicksort.',
    technologies: ['JavaScript', 'React.js'],
    image: '',
    url: 'https://cs-sorting-algorithms-visualizer.netlify.app/',
    githubUrl: 'https://github.com/Biyinzika-Joshua-J/sorting-algorithm-animations'
  },
  {
    title: 'Liistr',
    description:
      'A real estate directory that allows users to publish, browse and search property listings, including residential properties, commercial spaces and land.',
    technologies: ['Next.js', 'PostgreSQL'],
    image: '/logos/liistr-logo.png',
    url: 'https://liistr.com'
  },
  {
    title: 'Tabioo',
    description:
      'A visual database design tool for creating entity-relationship diagrams. It helps developers plan database structures and understand relationships between different entities before implementation.',
    technologies: ['Next.js', 'PostgreSQL'],
    image: '/logos/tabioo.ico',
    url: 'https://tabioo.josh-codes.dev/schema',
    githubUrl: 'https://github.com/Biyinzika-Joshua-J/tabioo'
  },
  {
    title: 'Recursive Descent Parser',
    description:
      'A parser built from scratch in JavaScript that processes a programming language with JavaScript-like syntax and converts it into an abstract syntax tree for further processing.',
    technologies: ['JavaScript'],
    image: '/logos/github.jpg',
    url: 'https://github.com/Biyinzika-Joshua-J/Predictive-Recursive-Descent-Parser',
    githubUrl: 'https://github.com/Biyinzika-Joshua-J/Predictive-Recursive-Descent-Parser'
  },
  {
    title: 'Inverted Index',
    description:
      'A Python implementation of an inverted index that organizes words and their locations across a collection of documents, allowing users to retrieve relevant documents without searching through each one individually.',
    technologies: ['Python'],
    image: '/logos/github.jpg',
    url: 'https://github.com/Biyinzika-Joshua-J/Expansive_Search',
    githubUrl: 'https://github.com/Biyinzika-Joshua-J/Expansive_Search'
  }
];

export const ArticlesData = [
  {
    title: 'React useEffect hook',
    description:
      'React useEffect hook is a function that takes two arguments, a function and an array of dependencies. It is used to perform side effects in function components.',
    icon: IconReact,
    url: 'https://medium.com/@joshuabiyinzika22/reacts-useeffect-hook-c71844d95e1d',
    publishedAt: 'Mar 20, 2024',
    height: 30,
    width: 30,
    animation: 'scale-110',
    medium: 'Medium'
  },
  {
    title: 'React useState hook',
    description:
      'React useState hook is a function that takes an initial state and returns an array with two elements. The first element is the current state and the second element is a function that updates the state.',
    icon: IconReact,
    url: 'https://medium.com/@joshuabiyinzika22/reacts-usestate-hook-574001ef0b10',
    publishedAt: 'Mar 19, 2024',
    height: 30,
    width: 30,
    animation: '-rotate-6'
  },
  {
    title: 'JavaScript Event Loop',
    description:
      'JavaScript event loop is a mechanism that allows JavaScript to perform non-blocking operations. It is responsible for executing code, collecting and processing events, and executing queued sub-tasks.',
    icon: IconBrandJavascript,
    url: 'https://medium.com/@joshuabiyinzika22/javascripts-event-loop-everything-you-need-to-know-23f440d6be41',
    publishedAt: 'Jan 31, 2024',
    height: 30,
    width: 30,
    animation: 'rotate-6'
  },
  {
    title: 'Hoisting in JavaScript',
    description:
      'Hoisting in JavaScript is a mechanism that allows you to access functions and variables before they are declared. It is a default behavior in JavaScript that moves declarations to the top of the scope.',
    icon: IconBrandJavascript,
    url: 'https://medium.com/@joshuabiyinzika22/what-is-hoisting-in-javascript-everything-you-need-to-know-8e933473d88d',
    publishedAt: 'Jan 23, 2024',
    height: 30,
    width: 30,
    animation: 'scale-110'
  },
  {
    title: 'This keyword in JavaScript',
    description:
      'The this keyword in JavaScript refers to the object that is executing the current function. It is a reference to the object that the function is a method of.',
    icon: IconBrandJavascript,
    url: 'https://medium.com/@joshuabiyinzika22/wth-is-the-javascript-this-keyword-everything-you-need-to-know-e69f33c14522',
    publishedAt: 'Jan 16, 2024',
    height: 30,
    width: 30,
    animation: 'rotate-12'
  }
];

export const SiteDescription =
  'Software engineer with 4 years of experience building and shipping web products, developer tools, APIs, and backend systems. I work mainly with TypeScript, Next.js, Python, Rust, and PostgreSQL, with a focus on clean architecture, performance, and real product impact.';

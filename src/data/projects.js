import {
  FiAlertTriangle,
  FiHome,
  FiTrash2,
  FiCheckCircle,
  FiActivity,
  FiGithub,
} from 'react-icons/fi'

export const PROJECTS = [
  {
    title: 'Supply Chain Risk Intelligence Agent',
    icon: FiAlertTriangle,
    color: 'text-red-500 bg-red-50 dark:bg-red-500/10',
    description:
      'An AI agent that scrapes supplier-related news, deduplicates it with ChromaDB, summarizes and analyzes risk, cross-references historical incidents, and scores impact using the Groq API — surfaced through a real-time React dashboard with live alerts.',
    tech: ['React', 'Groq API', 'ChromaDB', 'Newspaper4k', 'Python'],
    github: 'https://gitlab.com/hackhive1/supply-chain-risk-intelligent-agent',
    status: 'live',
  },
  {
    title: 'Hotel Reservation System',
    icon: FiHome,
    color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10',
    description:
      'A full-stack hotel booking platform where users can search hotels, check real-time room availability, and make reservations, backed by a relational database and a REST API.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'HTML', 'CSS'],
    github: 'https://github.com/fathimaabbas/Hotel-Reservation-System.git',
    status: 'live',
  },
  {
    title: 'BinItRight',
    icon: FiTrash2,
    color: 'text-green-500 bg-green-50 dark:bg-green-500/10',
    description:
      'A civic platform for reporting public waste disposal complaints, with separate admin and user interfaces, an image-based waste classifier, and a mini game promoting waste-sorting awareness.',
    tech: ['Python', 'Node.js', 'Express.js', 'HTML', 'CSS'],
    github: 'https://github.com/fathimaabbas/binitright.git',
    status: 'live',
  },
  {
    title: 'Automated Python Testing Tool',
    icon: FiCheckCircle,
    color: 'text-purple-500 bg-purple-50 dark:bg-purple-500/10',
    description:
      'A tool that automatically generates and runs Python tests using pytest, parsing source code with Python\'s AST module to understand structure, then produces readable test reports.',
    tech: ['Python', 'pytest', 'AST'],
    github: 'https://github.com/fathimaabbas/testcaseGenerator.git',
    status: 'live',
  },
  {
    title: 'Hospital Management System',
    icon: FiActivity,
    color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10',
    description:
      'A system for managing hospital operations — patient records, appointments, and staff coordination. Currently under development.',
    tech: ['In Progress'],
    github: null,
    status: 'in-progress',
  },
]

export { FiGithub }
import {
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiHtml5,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
} from 'react-icons/si'
import {
  FiCoffee,
  FiHash,
  FiLayers,
  FiGitBranch,
  FiServer,
  FiMonitor,
  FiRepeat,
  FiTarget,
  FiCode,
} from 'react-icons/fi'

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java', icon: FiCoffee },
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'C', icon: FiHash },
    ],
  },
  {
    title: 'Web Technologies',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'React.js', icon: SiReact },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: FiCode },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Core Concepts',
    skills: [
      { name: 'OOP', icon: FiLayers },
      { name: 'Data Structures & Algorithms', icon: FiGitBranch },
      { name: 'DBMS', icon: FiServer },
      { name: 'Operating Systems', icon: FiMonitor },
      { name: 'SDLC', icon: FiRepeat },
      { name: 'Problem Solving', icon: FiTarget },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Docker', icon: SiDocker },
      { name: 'Postman', icon: SiPostman },
    ],
  },
]
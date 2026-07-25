import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const SOCIALS = [
  { icon: FiGithub, href: 'https://github.com/fathimaabbas', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/fathimahhh', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:fathimaabbas101@gmail.com', label: 'Email' },
]

function SocialLinks() {
  return (
    <div className="flex items-center justify-center gap-6">
      {SOCIALS.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="text-2xl text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:-translate-y-1 hover:scale-110 transition-all duration-300"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
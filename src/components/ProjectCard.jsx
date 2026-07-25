import { motion } from 'framer-motion'
import { FiGithub, FiArrowUpRight } from 'react-icons/fi'

function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: 'easeOut' },
        },
      }}
      whileHover={{ y: -6 }}
      className="flex flex-col p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg transition-shadow"
    >
      {/* Icon header + status badge */}
      <div className="flex items-start justify-between mb-5">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${project.color}`}>
          <Icon />
        </div>

        {project.status === 'in-progress' && (
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
            In Progress
          </span>
        )}
      </div>

      {/* Title + description */}
      <h4 className="text-lg font-semibold text-black dark:text-white mb-2">
        {project.title}
      </h4>
      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* GitHub link */}
      {project.github ? (
        
         <a href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
        >
          <FiGithub />
          View on GitHub
          <FiArrowUpRight className="text-xs" />
        </a>
      ) : (
        <span className="text-sm text-gray-400 dark:text-gray-600">
          Repository coming soon
        </span>
      )}
    </motion.div>
  )
}

export default ProjectCard
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiGithub, FiArrowUpRight } from 'react-icons/fi'
import { PROJECTS } from '../data/projects'

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
}

function Projects() {
  const [[currentIndex, direction], setState] = useState([0, 0])

  const project = PROJECTS[currentIndex]
  const Icon = project.icon

  const goTo = (newIndex, dir) => {
    setState([newIndex, dir])
  }

  const handleNext = () => {
    const next = (currentIndex + 1) % PROJECTS.length
    goTo(next, 1)
  }

  const handlePrev = () => {
    const prev = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length
    goTo(prev, -1)
  }

  return (
    <section
      id="projects"
      className="py-24 px-6 lg:px-16 bg-gray-50 dark:bg-gray-950 transition-colors"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Projects
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
            Things I've built
          </h3>
        </motion.div>

        {/* Carousel */}
        <div className="relative flex items-center gap-4">
          {/* Left arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 items-center justify-center text-xl text-gray-600 dark:text-gray-300 hover:border-indigo-400 hover:text-indigo-500 transition-colors shadow-sm"
          >
            <FiChevronLeft />
          </button>

          {/* Card */}
          <div className="relative flex-1 overflow-hidden rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-md min-h-[420px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="grid grid-cols-1 lg:grid-cols-2"
              >
                {/* Visual panel */}
                <div className={`flex flex-col items-center justify-center gap-6 p-10 lg:p-14 ${project.color}`}>
                  <div className="w-28 h-28 rounded-3xl bg-white/60 dark:bg-black/20 backdrop-blur-sm flex items-center justify-center text-6xl">
                    <Icon />
                  </div>
                  {project.status === 'in-progress' && (
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                      In Progress
                    </span>
                  )}
                  <div className="flex flex-wrap justify-center gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/70 dark:bg-black/20 text-gray-700 dark:text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details panel */}
                <div className="flex flex-col justify-center p-10 lg:p-14">
                  <span className="text-sm text-gray-400 dark:text-gray-500 mb-2">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                  </span>
                  <h4 className="text-2xl lg:text-3xl font-bold text-black dark:text-white mb-4">
                    {project.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                    {project.description}
                  </p>

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black font-medium text-sm hover:scale-105 transition-transform"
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
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right arrow */}
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 items-center justify-center text-xl text-gray-600 dark:text-gray-300 hover:border-indigo-400 hover:text-indigo-500 transition-colors shadow-sm"
          >
            <FiChevronRight />
          </button>
        </div>

        {/* Mobile arrows (below card, since sides are hidden on small screens) */}
        <div className="flex sm:hidden justify-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center text-lg text-gray-600 dark:text-gray-300"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="w-11 h-11 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center text-lg text-gray-600 dark:text-gray-300"
          >
            <FiChevronRight />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > currentIndex ? 1 : -1)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === currentIndex
                  ? 'w-8 bg-indigo-500'
                  : 'w-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/skills'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 lg:px-16 bg-gray-50 dark:bg-gray-950 transition-colors"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Skills
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
            Technologies I work with
          </h3>
        </motion.div>

        <div className="flex flex-col gap-14">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title}>
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6">
                {category.title}
              </h4>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
              >
                {category.skills.map(({ name, icon: Icon }) => (
                  <motion.div
                    key={name}
                    variants={itemVariants}
                    className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-gray-900 shadow-sm hover:shadow-md dark:shadow-none dark:border dark:border-gray-800 transition-shadow"
                  >
                    <Icon className="text-4xl text-gray-700 dark:text-gray-300" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
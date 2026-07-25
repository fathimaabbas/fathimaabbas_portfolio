import { motion } from 'framer-motion'
import { FiUsers, FiClock, FiCode, FiTarget, FiMonitor } from 'react-icons/fi'

const experience = {
  role: 'Technical Team Member',
  org: 'ACM FISAT Student Chapter',
  period: 'Add your dates here',
  description:
    'Contributed to building websites for event registration and membership registration as part of the technical team — collaborating closely with fellow student developers to plan, build, and ship real systems used by the chapter.',
}

const SKILLS_GAINED = [
  { label: 'Teamwork', icon: FiUsers },
  { label: 'Time Management', icon: FiClock },
  { label: 'Full-Stack Development', icon: FiCode },
  { label: 'Delivering Under Deadlines', icon: FiTarget },
]

const avatarVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.15, duration: 0.5, ease: 'easeOut' },
  }),
}

const badgeContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const badgeVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

// Avatar cluster config: position offsets + individual float timing
const AVATARS = [
  { color: 'bg-indigo-400', size: 'w-20 h-20', pos: '-translate-x-10 -translate-y-4', duration: 3.2 },
  { color: 'bg-purple-400', size: 'w-16 h-16', pos: 'translate-x-12 -translate-y-10', duration: 2.6 },
  { color: 'bg-pink-400', size: 'w-16 h-16', pos: '-translate-x-14 translate-y-14', duration: 3.8 },
  { color: 'bg-blue-400', size: 'w-14 h-14', pos: 'translate-x-16 translate-y-12', duration: 3 },
]

function TeamVisual() {
  return (
    <div className="relative w-full h-72 flex items-center justify-center">
      {/* Center laptop icon (you) */}
      <motion.div
        custom={0}
        variants={avatarVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative z-10 w-24 h-24 rounded-2xl bg-gray-900 dark:bg-white flex items-center justify-center shadow-lg"
      >
        <FiMonitor className="text-4xl text-white dark:text-gray-900" />
      </motion.div>

      {/* Floating teammate avatars around it */}
      {AVATARS.map((avatar, i) => (
        <motion.div
          key={i}
          custom={i + 1}
          variants={avatarVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className={`absolute ${avatar.pos}`}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: avatar.duration,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className={`${avatar.size} ${avatar.color} rounded-full flex items-center justify-center shadow-md`}
          >
            <FiUsers className="text-xl text-white" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 lg:px-16 bg-white dark:bg-gray-900 transition-colors"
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
            Experience
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
            Where it started
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: team visual */}
          <TeamVisual />

          {/* Right: details + skills gained */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm text-gray-400 dark:text-gray-500 mb-1">
              {experience.period}
            </p>
            <h4 className="text-2xl font-semibold text-black dark:text-white">
              {experience.role}
            </h4>
            <p className="text-sm text-indigo-500 dark:text-indigo-400 mb-4">
              {experience.org}
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {experience.description}
            </p>

            <h5 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">
              What I Gained
            </h5>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={badgeContainerVariants}
              className="flex flex-wrap gap-3"
            >
              {SKILLS_GAINED.map(({ label, icon: Icon }) => (
                <motion.div
                  key={label}
                  variants={badgeVariants}
                  whileHover={{ scale: 1.08, y: -3 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-transparent hover:border-indigo-400 dark:hover:border-indigo-500 cursor-default transition-colors"
                >
                  <Icon className="text-indigo-500 dark:text-indigo-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience
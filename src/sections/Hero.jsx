import { motion } from 'framer-motion'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'
import heroPhoto from '../assets/hero-photo.jpg'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20 px-6 lg:px-16 pt-28 pb-16 lg:pt-28 lg:pb-0"
    >
      {/* Left: clear photo, anchored to top so any crop happens at the bottom */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full lg:w-2/5 flex justify-center"
      >
        <img
          src={heroPhoto}
          alt="FATHIMA ABBAS"
          className="w-full max-w-lg h-[420px] lg:h-[480px] rounded-3xl object-cover object-top shadow-xl"
        />
      </motion.div>

      {/* Right: text content, pushed right with more spacing */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full lg:w-3/5 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 lg:pl-6"
      >
        <motion.p variants={itemVariants} className="text-gray-500 dark:text-gray-400 text-lg">
          Hi, I'm
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold tracking-tight text-black dark:text-white"
        >
          FATHIMA ABBAS
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-md"
        >
          Turning ideas into intelligent software with AI, LLMs, and Full-Stack Development.
        </motion.h2>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-4 mt-2">
          <Button href="#projects" variant="primary">
            View Projects
          </Button>
          <Button href="/resume.pdf" variant="secondary">
            Download Resume
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-4">
          <SocialLinks />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
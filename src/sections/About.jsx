import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-6 lg:px-16 py-24 bg-white dark:bg-gray-900 transition-colors"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
          About Me
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-8">
          A little about my journey
        </h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          I'm a full-stack developer who builds complete web applications
          end-to-end — from responsive, interactive frontends to the APIs
          and backend systems (Node.js and beyond) that power them.
        </p>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          More recently, I've been focused on LLM-powered applications —
          designing and building multi-agent systems where autonomous
          agents coordinate through APIs to handle complex, multi-step
          tasks. I enjoy working at the intersection of traditional
          full-stack engineering and this newer wave of AI-driven,
          agent-based architecture.
        </p>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          Whether it's a polished UI, a robust API, or an agent pipeline
          orchestrating LLM calls, I care about building things that are
          reliable, well-structured, and genuinely useful.
        </p>
      </motion.div>
    </section>
  )
}

export default About
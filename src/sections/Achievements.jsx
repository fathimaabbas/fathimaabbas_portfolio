import { motion } from 'framer-motion'
import { FiAward, FiFilm } from 'react-icons/fi'
import hackathonPhoto from '../assets/hackathon-photo.jpg'

const achievement = {
  title: 'Storyboard Generator',
  event: 'National-Level Film-Based AI Hackathon',
  prize: '2nd Prize',
  description:
    "Built with a team as part of a national-level hackathon: an AI tool that takes a film script as input and generates a visual storyboard — preserving consistent character appearance across scenes — powered by Gemini 2.5 Flash and Imagen.",
  tech: ['Gemini 2.5 Flash', 'Imagen', 'HTML', 'JavaScript', 'CSS'],
}

function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 px-6 lg:px-16 bg-white dark:bg-gray-900 transition-colors"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-amber-500 mb-3">
            <FiFilm className="text-lg" />
            <span className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Achievements
            </span>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
            Recognition
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-amber-100 dark:border-amber-500/20 bg-gradient-to-br from-amber-50 via-white to-white dark:from-amber-500/10 dark:via-gray-900 dark:to-gray-900"
        >
          {/* Film strip perforation, top */}
          <div className="flex justify-between px-4 pt-3">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="w-2.5 h-2.5 rounded-sm bg-gray-900/10 dark:bg-white/10" />
            ))}
          </div>

          <div className="flex flex-col items-center p-8 lg:p-12">
            {/* Photo, centered and tilted */}
            <div className="relative mb-10 mt-2">
              <div className="absolute inset-0 bg-amber-300/30 dark:bg-amber-400/10 blur-3xl rounded-full" />
              <img
                src={hackathonPhoto}
                alt="Team at the film-based AI hackathon"
                className="relative w-full max-w-md aspect-video object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
              />
              {/* Prize corner badge */}
              <div className="absolute -bottom-4 -right-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center text-2xl text-white shadow-md rotate-3">
                <FiAward />
              </div>
            </div>

            {/* Details, centered below */}
            <div className="text-center max-w-lg">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300 mb-3">
                {achievement.prize}
              </span>

              <h4 className="text-xl lg:text-2xl font-bold text-black dark:text-white mb-1">
                {achievement.title}
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {achievement.event}
              </p>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                {achievement.description}
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                {achievement.tech.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Film strip perforation, bottom */}
          <div className="flex justify-between px-4 pb-3">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="w-2.5 h-2.5 rounded-sm bg-gray-900/10 dark:bg-white/10" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
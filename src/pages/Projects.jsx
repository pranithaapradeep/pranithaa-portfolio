import { motion } from 'framer-motion'
import { GitBranch, ExternalLink } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'AgriVision AI',
    description:
      'Monitor crop health, predict pest outbreaks, analyze soil conditions, and generate actionable farm intelligence using satellite imagery, hyperspectral data, and deep learning.',
    tech: ['Java', 'Python', 'TensorFlow', 'AWS'],
    github: 'https://github.com/pranithaapradeep/agrivision-ai',
    live: null,
    gradient: 'from-violet-500 to-purple-700',
    accent: '#8B5CF6',
  },
  {
    id: 2,
    title: 'Debt Repayment Planner',
    description:
      'A full-stack web application helping users manage loans and visualize repayment strategies using Snowball and Avalanche methods.',
    tech: ['Java', 'Spring Boot', 'SQL', 'React'],
    github: 'https://github.com/pranithaapradeep/debt-repayment-planner',
    live: null,
    gradient: 'from-pink-500 to-rose-600',
    accent: '#EC4899',
  },
  {
    id: 3,
    title: 'FocusLoop',
    description:
      'A productivity tool allowing users to loop YouTube videos, create custom study sessions, and take notes for focused work.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: null,
    live: 'https://pranithaapradeep.github.io/focusloop/',
    gradient: 'from-lavender to-violet-400',
    accent: '#C4B5FD',
  },
  {
    id: 4,
    title: 'NLP Message Classifier',
    description:
      'Machine learning application that classifies SMS messages as spam or ham using NLP techniques and a Streamlit interface.',
    tech: ['Python', 'NLP', 'Streamlit'],
    github: 'https://github.com/pranithaapradeep/NLP-Based-Message-Classifier',
    live: null,
    gradient: 'from-violet-600 to-pink-500',
    accent: '#8B5CF6',
  },
]

export default function Projects() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4">
      {/* BG orb */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">What I've built</p>
          <h1 className="section-title">Projects</h1>
          <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="card-glass overflow-hidden group flex flex-col"
            >
              {/* Card header */}
              <div
                className="relative h-48 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${project.accent}30 0%, ${project.accent}08 100%)` }}
              >
                {/* Decorative circles */}
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full"
                  style={{ background: `radial-gradient(circle, ${project.accent}25 0%, transparent 70%)` }} />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full"
                  style={{ background: `radial-gradient(circle, ${project.accent}15 0%, transparent 70%)` }} />

                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-16"
                  style={{ background: 'linear-gradient(to top, #18122B, transparent)' }} />

                {/* Number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-bold border border-foreground/10 text-foreground/30">
                  0{project.id}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-lavender transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-foreground/55 text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-body font-medium border border-violet/25 bg-violet/10 text-lavender"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-auto">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 btn-outline text-xs py-2 px-4"
                    >
                      <GitBranch size={14} /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 btn-primary text-xs py-2 px-4"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

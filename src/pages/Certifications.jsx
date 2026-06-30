import { motion } from 'framer-motion'
import { Award, Shield, Cloud, Network, BookOpen, BarChart2, Database } from 'lucide-react'

const certifications = [
  {
    title: 'AWS Certified Developer Associate',
    issuer: 'Amazon Web Services',
    icon: Cloud,
    accent: '#FF9900',
    category: 'Cloud',
  },
  {
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    icon: Cloud,
    accent: '#0078D4',
    category: 'Cloud',
  },
  {
    title: 'Google Cloud Skills Boost',
    issuer: 'Google Cloud',
    icon: Cloud,
    accent: '#4285F4',
    category: 'Cloud',
  },
  {
    title: 'Cisco Networking Certification',
    issuer: 'Cisco',
    icon: Network,
    accent: '#1BA0D7',
    category: 'Networking',
  },
  {
    title: 'NPTEL Programming in Java',
    issuer: 'NPTEL',
    icon: BookOpen,
    accent: '#8B5CF6',
    category: 'Programming',
  },
  {
    title: 'Data Analysis',
    issuer: 'GUVI',
    icon: BarChart2,
    accent: '#EC4899',
    category: 'Data',
  },
  {
    title: 'SQL',
    issuer: 'HackerRank',
    icon: Database,
    accent: '#2EC866',
    category: 'Programming',
  },
]

export default function Certifications() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4">
      {/* BG orbs */}
      <div className="pointer-events-none absolute top-10 right-0 w-[400px] h-[400px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #C4B5FD 0%, transparent 70%)' }} />
      <div className="pointer-events-none absolute bottom-10 left-0 w-[350px] h-[350px] rounded-full opacity-10"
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
          <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">Credentials</p>
          <h1 className="section-title">Certifications</h1>
          <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
          <p className="text-foreground/40 text-sm mt-4 font-body">
            Industry-recognized certifications spanning cloud, networking, and programming
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-glass p-6 relative overflow-hidden group"
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-300 group-hover:h-1"
                style={{ background: `linear-gradient(90deg, ${cert.accent}, #8B5CF6)` }}
              />

              {/* Category badge */}
              <div className="absolute top-4 right-4">
                <span className="px-2 py-0.5 rounded text-xs font-body text-foreground/30 border border-foreground/10">
                  {cert.category}
                </span>
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${cert.accent}20`, border: `1px solid ${cert.accent}40` }}
              >
                <cert.icon size={22} style={{ color: cert.accent }} />
              </div>

              {/* Content */}
              <h3 className="font-heading font-semibold text-foreground text-base mb-2 group-hover:text-lavender transition-colors duration-300 pr-16">
                {cert.title}
              </h3>
              <p className="text-foreground/40 text-xs font-body">{cert.issuer}</p>

              {/* Shield decoration */}
              <Shield
                size={64}
                className="absolute -bottom-4 -right-4 opacity-5 transition-opacity duration-300 group-hover:opacity-10"
                style={{ color: cert.accent }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-glass p-8 text-center"
          style={{ borderColor: 'rgba(139,92,246,0.3)' }}
        >
          <Award size={32} className="text-lavender mx-auto mb-4" />
          <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Continuously Learning</h3>
          <p className="text-foreground/50 text-sm max-w-md mx-auto">
            Committed to staying current with industry trends through ongoing certifications and professional development.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2, Trophy, Code2, Star, Award, BarChart2 } from 'lucide-react'

const experiences = [
  {
    role: 'Data Analyst Intern',
    company: 'Jupiter Talent Solutions',
    type: 'Internship',
    icon: BarChart2,
    responsibilities: [
      'Performed data cleaning and preprocessing on datasets.',
      'Created Power BI dashboards and reports for data visualization.',
      'Analyzed datasets to identify trends and generate insights.',
      'Assisted in business reporting and performance analysis.',
      'Collaborated with teams to support data-driven decision making.',
    ],
  },
]

const achievements = [
  { icon: Code2,    text: 'Solved 100+ coding problems on competitive programming platforms.' },
  { icon: Trophy,   text: 'Built multiple AI/ML and Full-Stack projects spanning agriculture, finance, and productivity.' },
  { icon: Star,     text: 'SheFi Scholar — completed learning programs in Web3, blockchain, and decentralized finance.' },
  { icon: BarChart2, text: 'Data Analyst Internship experience with Power BI dashboards and business reporting.' },
  { icon: Award,    text: 'Strong foundation in Java Development and Data Analysis with industry-relevant certifications.' },
]

export default function Experience() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4">
      <div
        className="pointer-events-none absolute top-20 left-0 w-[450px] h-[450px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">My Journey</p>
          <h1 className="section-title">Experience</h1>
          <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6 mb-20">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-glass p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />

              <div className="flex items-start gap-5">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}
                >
                  <exp.icon size={22} className="text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-heading font-bold text-xl text-foreground">{exp.role}</h3>
                      <p className="text-lavender font-body text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-body font-medium border border-violet/30 bg-violet/10 text-lavender">
                      {exp.type}
                    </span>
                  </div>

                  <div className="border-t border-lavender/10 mt-5 pt-5 space-y-3">
                    {exp.responsibilities.map((resp, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <CheckCircle2 size={16} className="text-violet flex-shrink-0 mt-0.5" />
                        <p className="text-foreground/60 text-sm leading-relaxed">{resp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* SheFi Scholar card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="card-glass p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: 'linear-gradient(90deg, #EC4899, #C4B5FD)' }} />

            <div className="flex items-start gap-5">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #EC4899, #C4B5FD)' }}
              >
                <Star size={22} className="text-white" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-foreground">SheFi Scholar</h3>
                    <p className="text-pink font-body text-sm mt-0.5">SheFi</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-body font-medium border border-pink/30 bg-pink/10 text-pink">
                    Scholar
                  </span>
                </div>

                <p className="text-foreground/55 text-sm leading-relaxed mb-5">
                  Selected as a SheFi Scholar and completed learning programs focused on Web3, blockchain, decentralized finance, and digital assets.
                </p>

                <div className="border-t border-lavender/10 pt-5">
                  <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">Key Learning Areas</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Blockchain & Web3 Fundamentals',
                      'DeFi Concepts',
                      'Crypto Wallets & Transactions',
                      'NFTs & Digital Assets',
                    ].map((area) => (
                      <div key={area} className="flex items-start gap-3">
                        <CheckCircle2 size={16} className="text-pink flex-shrink-0 mt-0.5" />
                        <p className="text-foreground/60 text-sm leading-relaxed">{area}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-center mb-10">Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-glass p-6 flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #8B5CF680, #EC489980)' }}
                >
                  <item.icon size={18} className="text-lavender" />
                </div>
                <p className="text-foreground/60 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

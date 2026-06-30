import { motion } from 'framer-motion'
import { Code, GraduationCap, MapPin, Calendar } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const skills = ['Java', 'SQL', 'HTML', 'CSS']

const education = [
  {
    institution: 'Sri Krishna College of Engineering and Technology',
    degree: 'B.Tech — Computer Science and Business Systems',
    score: '8.45 CGPA',
    period: '2023 – 2027',
    current: true,
  },
  {
    institution: 'National Model Senior Secondary School, Coimbatore',
    degree: 'Higher Secondary Certificate (HSC)',
    score: '76%',
    period: '2021 – 2023',
    current: false,
  },
  {
    institution: 'Vignan Global Gen School, Hyderabad',
    degree: 'Secondary School Certificate (SSC)',
    score: '91%',
    period: '2015 – 2021',
    current: false,
  },
]

export default function About() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4">
      <div
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp} custom={0}
          className="text-center mb-16"
        >
          <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">Get to know me</p>
          <h1 className="section-title">About Me</h1>
          <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
        </motion.div>

        {/* ── Bio + Photo ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-20">
          {/* London photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed border-violet/30 animate-spin"
                style={{ animationDuration: '20s' }}
              />
              <div className="absolute inset-4 rounded-full border border-lavender/20" />
              <div
                className="absolute inset-6 rounded-full overflow-hidden"
                style={{ boxShadow: '0 0 40px rgba(139,92,246,0.25)' }}
              >
                <img
                  src="/gallery/about.jpg"
                  alt="Pranithaa Pradeep"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-6 right-6 w-4 h-4 rounded-full bg-pink shadow-lg shadow-pink/50" />
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-2 text-lavender/60 text-sm font-body mb-3">
              <MapPin size={14} />
              <span>India</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-6">
              Software Engineering &amp;<br />
              <span className="gradient-text">Data Analytics Enthusiast</span>
            </h2>
            <div className="space-y-4 text-foreground/60 leading-relaxed text-sm sm:text-base">
              <p>
                I am a final-year Computer Science and Business Systems student at Sri Krishna College of Engineering and Technology (SKCET), passionate about software development, data analysis, and problem-solving.
              </p>
              <p>
                My interests include Java development, database management, web technologies, and building practical applications that solve real-world problems. Through internships, projects, and continuous learning, I have developed strong analytical and technical skills.
              </p>
              <p>
                I am currently seeking Software Engineering and Data Analyst opportunities where I can contribute, learn, and grow as a technology professional.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Skills ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="section-title text-center mb-10">Skills</h2>
          <div className="max-w-2xl mx-auto card-glass p-8">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}
              >
                <Code size={18} className="text-white" />
              </div>
              <h3 className="font-heading font-semibold text-lavender">Programming &amp; Database</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm font-body font-medium text-lavender border border-violet/30 bg-violet/10 hover:border-violet/60 hover:bg-violet/20 transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Education ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-center mb-10">Education</h2>
          <div className="relative max-w-3xl mx-auto">
            <div
              className="absolute left-6 top-8 bottom-8 w-px hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, #8B5CF6, #EC4899, transparent)' }}
            />
            <div className="space-y-5">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="sm:pl-16 relative"
                >
                  <div
                    className="hidden sm:flex absolute left-0 top-5 w-12 h-12 rounded-full items-center justify-center z-10"
                    style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}
                  >
                    <GraduationCap size={20} className="text-white" />
                  </div>
                  <div className="card-glass p-6 relative overflow-hidden">
                    {edu.current && (
                      <div
                        className="absolute top-0 left-0 right-0 h-0.5"
                        style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}
                      />
                    )}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-heading font-semibold text-foreground text-base leading-snug mb-1">
                          {edu.institution}
                        </h3>
                        <p className="text-lavender font-body text-sm">{edu.degree}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                        <span className="font-heading font-bold text-lg gradient-text">{edu.score}</span>
                        {edu.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-body border border-violet/30 bg-violet/10 text-lavender">
                            Current
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground/40 text-xs font-body">
                      <Calendar size={12} />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

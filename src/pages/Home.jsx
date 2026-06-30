import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  GitBranch, Link2, Mail, Code2,
  ArrowRight, Download, ChevronDown,
  BookOpen, Compass, Activity, Music2, Crown, Cpu,
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

const stats = [
  { value: '100+', label: 'Problems Solved' },
  { value: '4',    label: 'Featured Projects' },
  { value: '1',    label: 'Data Analyst Internship' },
  { value: '7+',   label: 'Certifications' },
]

const socials = [
  { icon: Link2,     href: 'https://www.linkedin.com/in/pranithaa-pradeep-38ba2b25a', label: 'LinkedIn' },
  { icon: GitBranch, href: 'https://github.com/pranithaapradeep',                      label: 'GitHub' },
  { icon: Code2,     href: 'https://leetcode.com/u/aZ00oI1yfQ/',                       label: 'LeetCode' },
  { icon: Mail,      href: 'mailto:pranithaa910@gmail.com',                             label: 'Email' },
]

const interests = [
  { icon: BookOpen, label: 'Reading' },
  { icon: Compass,  label: 'Travelling' },
  { icon: Activity, label: 'Fitness' },
  { icon: Music2,   label: 'Dancing' },
  { icon: Crown,    label: 'Chess' },
  { icon: Cpu,      label: 'Technology' },
]

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #C4B5FD 0%, transparent 70%)' }} />
      </div>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-16 pb-10">
        <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Hero image – traditional outfit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-first lg:order-last flex-shrink-0 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-violet/30 animate-spin"
                style={{ animationDuration: '20s' }} />
              <div className="absolute inset-4 rounded-full border border-lavender/20" />
              <div className="absolute inset-6 rounded-full overflow-hidden"
                style={{ boxShadow: '0 0 60px rgba(139,92,246,0.3)' }}>
                <img
                  src="/gallery/gallery.jpg"
                  alt="Pranithaa Pradeep"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-6 right-6 w-4 h-4 rounded-full bg-pink shadow-lg shadow-pink/50" />
            </div>
          </motion.div>

          {/* Text content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet/30 bg-violet/10 text-lavender text-xs font-body font-medium tracking-widest uppercase mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-pink animate-pulse" />
              Open to Software Engineering Opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-4"
            >
              <span className="text-foreground">Pranithaa</span>
              <br />
              <span className="gradient-text">Pradeep</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="font-heading text-lavender/80 text-base sm:text-lg font-medium tracking-wide mb-6"
            >
              Software Engineer &nbsp;|&nbsp; Java Developer &nbsp;|&nbsp; Data Analyst
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className="text-foreground/60 text-base sm:text-lg leading-relaxed max-w-xl mb-4"
            >
              Building intelligent applications, modern web experiences, and impactful software solutions.
            </motion.p>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={3.5}
              className="text-foreground/40 text-sm leading-relaxed max-w-lg mb-10"
            >
              Final-Year Computer Science and Business Systems Student passionate about Java Development, Data Analytics, and Software Engineering.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={4}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <Link to="/projects" className="btn-primary flex items-center gap-2">
                Explore Projects <ArrowRight size={16} />
              </Link>
              <a
                href="/resume.pdf"
                download="Pranithaa_Pradeep_Resume.pdf"
                className="btn-outline flex items-center gap-2"
              >
                <Download size={16} /> Download Resume
              </a>
              <Link to="/contact" className="btn-outline flex items-center gap-2">
                Contact Me <Mail size={16} />
              </Link>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={5}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-full flex items-center justify-center border border-lavender/20 text-foreground/50 hover:text-lavender hover:border-violet/60 hover:bg-violet/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-foreground/30"
        >
          <span className="text-xs tracking-widest uppercase font-body">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats ── */}
      <section className="relative py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-glass p-6 text-center"
              >
                <div className="font-heading font-bold text-3xl sm:text-4xl gradient-text mb-2">{stat.value}</div>
                <div className="text-foreground/50 text-sm font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interests ── */}
      <section className="relative py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">Beyond work</p>
            <h2 className="section-title">Interests</h2>
            <div className="w-12 h-0.5 mx-auto mt-3" style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {interests.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="card-glass p-5 flex flex-col items-center gap-3 text-center group cursor-default"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #8B5CF620, #EC489920)', border: '1px solid rgba(196,181,253,0.15)' }}
                >
                  <Icon size={20} className="text-lavender group-hover:text-pink transition-colors duration-300" />
                </div>
                <span className="text-foreground/60 text-xs font-body font-medium group-hover:text-lavender transition-colors duration-300">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

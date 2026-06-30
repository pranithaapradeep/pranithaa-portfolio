import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { GitBranch, Link2, Mail, Code2, Send, MapPin, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react'

// ── Replace these three values after setting up EmailJS ──
const EMAILJS_SERVICE_ID  = 'service_dhi4mya'
const EMAILJS_TEMPLATE_ID = 'template_3onxei4'
const EMAILJS_PUBLIC_KEY  = 'hLos7Lqo3mXwWxi2F'

const socials = [
  {
    icon: Link2,
    label: 'LinkedIn',
    value: 'pranithaa-pradeep-38ba2b25a',
    href: 'https://www.linkedin.com/in/pranithaa-pradeep-38ba2b25a',
  },
  {
    icon: GitBranch,
    label: 'GitHub',
    value: 'pranithaapradeep',
    href: 'https://github.com/pranithaapradeep',
  },
  {
    icon: Code2,
    label: 'LeetCode',
    value: 'aZ00oI1yfQ',
    href: 'https://leetcode.com/u/aZ00oI1yfQ/',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'pranithaa910@gmail.com',
    href: 'mailto:pranithaa910@gmail.com',
  },
]

const inputStyle = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(196,181,253,0.12)',
}

const inputClass =
  'w-full px-4 py-3 rounded-xl text-foreground/80 text-sm font-body placeholder:text-foreground/25 outline-none transition-all duration-300 focus:border-violet/60'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  const reset = () => setStatus('idle')

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4">
      {/* BG orbs */}
      <div className="pointer-events-none absolute top-0 right-0 w-[450px] h-[450px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }} />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">Get in touch</p>
          <h1 className="section-title">Contact Me</h1>
          <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
          <p className="text-foreground/40 text-sm mt-4 font-body max-w-md mx-auto">
            Open to Software Engineering opportunities, collaborations, and conversations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="card-glass p-6">
              <div className="flex items-center gap-2 text-lavender/60 text-xs font-body mb-4">
                <MapPin size={13} />
                <span>India</span>
              </div>
              <h3 className="font-heading font-semibold text-foreground text-lg mb-2">Let's Connect</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>

            <div className="space-y-3">
              {socials.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="card-glass p-4 flex items-center gap-4 group"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #8B5CF620, #EC489920)' }}>
                    <Icon size={16} className="text-lavender group-hover:text-pink transition-colors" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-foreground/40 text-xs font-body">{label}</p>
                    <p className="text-foreground/70 text-sm font-body truncate group-hover:text-lavender transition-colors">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="card-glass p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />

              <div className="flex items-center gap-3 mb-6">
                <MessageSquare size={18} className="text-lavender" />
                <h3 className="font-heading font-semibold text-foreground text-lg">Send a Message</h3>
              </div>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}>
                      <CheckCircle2 size={28} className="text-white" />
                    </div>
                    <h4 className="font-heading font-semibold text-foreground text-lg mb-2">Message Sent!</h4>
                    <p className="text-foreground/50 text-sm mb-6">
                      Thank you for reaching out. I'll get back to you soon.
                    </p>
                    <button onClick={reset} className="btn-outline text-sm">
                      Send Another
                    </button>
                  </motion.div>
                ) : status === 'error' ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #EC4899, #8B5CF6)' }}>
                      <AlertCircle size={28} className="text-white" />
                    </div>
                    <h4 className="font-heading font-semibold text-foreground text-lg mb-2">Something went wrong</h4>
                    <p className="text-foreground/50 text-sm mb-6">
                      The message couldn't be sent. Please try again or email me directly.
                    </p>
                    <button onClick={reset} className="btn-outline text-sm">
                      Try Again
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-foreground/50 text-xs font-body uppercase tracking-wider mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          placeholder="Your full name"
                          className={inputClass}
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label className="block text-foreground/50 text-xs font-body uppercase tracking-wider mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          placeholder="your@email.com"
                          className={inputClass}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-foreground/50 text-xs font-body uppercase tracking-wider mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                        placeholder="What's this about?"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label className="block text-foreground/50 text-xs font-body uppercase tracking-wider mb-2">
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        placeholder="Tell me about your project or opportunity..."
                        className={`${inputClass} resize-none`}
                        style={inputStyle}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

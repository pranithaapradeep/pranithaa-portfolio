import { Link } from 'react-router-dom'
import { GitBranch, Link2, Mail, Code2 } from 'lucide-react'

const socials = [
  { icon: Link2, href: 'https://www.linkedin.com/in/pranithaa-pradeep-38ba2b25a', label: 'LinkedIn' },
  { icon: GitBranch, href: 'https://github.com/pranithaapradeep', label: 'GitHub' },
  { icon: Code2, href: 'https://leetcode.com/u/aZ00oI1yfQ/', label: 'LeetCode' },
  { icon: Mail, href: 'mailto:pranithaa910@gmail.com', label: 'Email' },
]

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
  { name: 'Certifications', path: '/certifications' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-lavender/10 bg-card/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-3">
              <span className="font-heading font-bold text-2xl gradient-text">Pranithaa Pradeep</span>
            </Link>
            <p className="text-foreground/50 text-sm leading-relaxed">
              Software Engineer · Java Developer · AI/ML Enthusiast
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="font-heading font-semibold text-lavender text-sm uppercase tracking-widest mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-foreground/50 hover:text-lavender text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-heading font-semibold text-lavender text-sm uppercase tracking-widest mb-4">
              Connect
            </h3>
            <div className="flex gap-3 flex-wrap">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-lavender/20 text-foreground/50 hover:text-lavender hover:border-violet/60 hover:bg-violet/10 transition-all duration-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <p className="text-foreground/40 text-sm mt-4">
              pranithaa910@gmail.com
            </p>
          </div>
        </div>

        <div className="border-t border-lavender/10 mt-10 pt-6 text-center">
          <p className="text-foreground/30 text-xs">
            &copy; {new Date().getFullYear()} Pranithaa Pradeep. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

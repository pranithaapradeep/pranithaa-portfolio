import { motion } from 'framer-motion'

// All confirmed present in public/gallery/
const photos = [
  { src: '/gallery/gallery.jpg',  height: 'h-72' },
  { src: '/gallery/running.jpg',  height: 'h-80' },
  { src: '/gallery/hero.jpg',     height: 'h-64' },
  { src: '/gallery/events.jpg',   height: 'h-72' },
  { src: '/gallery/teamwork.jpg', height: 'h-64' },
  { src: '/gallery/about.jpg',    height: 'h-80' },
  { src: '/gallery/travel.jpg',   height: 'h-72' },
]

const placeholders = []

export default function Gallery() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4">
      <div
        className="pointer-events-none absolute top-20 right-10 w-[400px] h-[400px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-lavender/60 text-xs uppercase tracking-widest font-body mb-3">Beyond Technology</p>
          <h1 className="section-title">Gallery</h1>
          <div
            className="w-16 h-0.5 mx-auto mt-4"
            style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}
          />
          <p className="text-foreground/40 text-sm mt-5 font-body max-w-lg mx-auto leading-relaxed">
            A glimpse into my interests, experiences, and activities beyond academics and technology.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">

          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="break-inside-avoid mb-5"
            >
              <div
                className={`relative overflow-hidden rounded-2xl group ${photo.height}`}
                style={{
                  boxShadow: '0 4px 24px rgba(139,92,246,0.10)',
                  border: '1px solid rgba(196,181,253,0.08)',
                }}
              >
                <img
                  src={photo.src}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                {/* Subtle permanent vignette at edges only */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, transparent 60%, rgba(11,6,22,0.35) 100%)',
                  }}
                />
              </div>
            </motion.div>
          ))}

          {placeholders.map((p, i) => (
            <motion.div
              key={`placeholder-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (photos.length + i) * 0.07 }}
              className="break-inside-avoid mb-5"
            >
              <div
                className={`relative overflow-hidden rounded-2xl ${p.height}`}
                style={{
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.07) 0%, rgba(236,72,153,0.04) 100%)',
                  border: '1px solid rgba(196,181,253,0.08)',
                }}
              />
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  )
}

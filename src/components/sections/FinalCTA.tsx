import { motion } from 'framer-motion'
import { profile } from '../../data/content'
import { MagneticButton } from '../ui/MagneticButton'
import { CopyEmail } from '../ui/CopyEmail'
import { TextReveal } from '../ui/TextReveal'
import { ParticleField } from '../effects/ParticleField'
import { GridOverlay } from '../effects/GridOverlay'

export function ContactContent() {
  return (
    <div className="relative flex min-h-[75vh] flex-col justify-between overflow-hidden py-16 sm:py-20">
      <GridOverlay />
      <ParticleField className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 50% at 50% 40%, rgba(242,119,143,0.07), transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-body text-xs font-semibold tracking-[0.35em] text-mist uppercase"
        >
          The Story Doesn&rsquo;t End Here.
        </motion.p>

        <h2 className="text-balance font-display text-[11vw] font-medium leading-[0.98] tracking-[-0.02em] text-off-white sm:text-7xl md:text-8xl">
          <TextReveal text="Let's Build Something." />
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="mt-12"
        >
          <CopyEmail
            email={profile.email}
            trailing={
              <>
                {profile.github && (
                  <MagneticButton href={profile.github} variant="ghost" cursor="link">
                    GitHub
                  </MagneticButton>
                )}
                {profile.linkedin && (
                  <MagneticButton href={profile.linkedin} variant="ghost" cursor="link">
                    LinkedIn
                  </MagneticButton>
                )}
              </>
            }
          />
        </motion.div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 px-6">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance text-center font-display text-[9vw] font-medium tracking-[-0.02em] sm:text-6xl"
          style={{ WebkitTextStroke: '1px var(--color-smoke)', color: 'transparent' }}
        >
          {profile.nameParts.join(' ')}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.4em' }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="font-body text-xs font-semibold text-smoke uppercase"
        >
          Fin.
        </motion.p>
      </div>
    </div>
  )
}

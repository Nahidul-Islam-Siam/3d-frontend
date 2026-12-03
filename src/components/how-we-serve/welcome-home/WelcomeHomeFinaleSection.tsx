import { motion } from 'framer-motion';
import FigmaButton from '@/components/common/FigmaButton';

export interface WelcomeHomeFinaleSectionProps {
  id?: string;
  className?: string;
}

export default function WelcomeHomeFinaleSection({
  id = 'welcome-home-finale',
  className = '',
}: WelcomeHomeFinaleSectionProps) {
  return (
    <section 
      id={id}
      className={`relative w-full bg-[#FAF4E6] pt-10 sm:pt-14 pb-20 sm:pb-28 lg:pb-32 px-4 sm:px-8 lg:px-12 select-none overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[1420px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[32px] sm:rounded-[56px] px-6 sm:px-12 lg:px-[75px] py-14 sm:py-[75px] lg:min-h-[626px] bg-[#A009E4]/90 flex flex-col justify-center overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center text-center">
            
            {/* Top Subtitle */}
            <p 
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-[#F6F6F6] text-base sm:text-xl lg:text-[24px] font-bold text-center mb-3 sm:mb-4 leading-normal"
            >
              Every veteran deserves a place to begin again
            </p>

            {/* Main Title: Let's Help Welcome The Next Hero Home. */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: '1.22',
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#F6F6F6] text-center tracking-normal mb-10 sm:mb-12 lg:mb-[64px] max-w-3xl"
            >
              Let&apos;s Help Welcome The Next<br className="hidden sm:inline" /> Hero Home.
            </h2>

            {/* 3 Outline Capsule Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 w-full">
              <FigmaButton
                to="/contact?subject=housing-partner"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Become a Housing Partner
              </FigmaButton>

              <FigmaButton
                to="/donate?category=furnishings"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Support Veteran Housing
              </FigmaButton>

              <FigmaButton
                to="/movement"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Join the Movement
              </FigmaButton>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

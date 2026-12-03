import { motion } from 'framer-motion';
import FigmaButton from '@/components/common/FigmaButton';

export default function YouMatterFinaleSection() {
  return (
    <section 
      id="you-matter-finale"
      className="relative w-full bg-[#FAF4E6] pt-10 sm:pt-14 lg:pt-16 pb-20 sm:pb-28 lg:pb-32 px-4 sm:px-8 lg:px-12 select-none overflow-hidden"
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
            <p className="text-[#F6F6F6]/90 text-[15px] sm:text-[18px] font-sans font-normal mb-3 sm:mb-4 tracking-wide">
              Because every young person deserves to know...
            </p>

            {/* Main Title: You Matter. */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: '1.22',
              }}
              className="text-4xl sm:text-5xl lg:text-[48px] font-semibold text-[#F6F6F6] tracking-normal mb-10 sm:mb-14 lg:mb-[64px]"
            >
              You Matter.
            </h2>

            {/* 4 Outline Capsule Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 w-full">
              <FigmaButton
                to="/experience-the-story"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Learn More
              </FigmaButton>

              <FigmaButton
                to="/contact?subject=partner"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Partner With Us
              </FigmaButton>

              <FigmaButton
                to="/movement?tab=volunteer"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Volunteer
              </FigmaButton>

              <FigmaButton
                to="/how-we-serve#hallway-of-possibilities"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Return to the Hallway
              </FigmaButton>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

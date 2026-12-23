import { motion } from 'framer-motion';
import FigmaButton from '@/components/common/FigmaButton';
// AI-generated (Gemini): diverse hands dropping bills & coins into a purple DONATE box
import donationBoxImg from '@/assets/donate/donate-box-hands.jpg';

interface DonateHeroSectionProps {
  onDonateClick: () => void;
  onScrollClick?: () => void;
}

export default function DonateHeroSection({
  onDonateClick,
  onScrollClick: _onScrollClick,
}: DonateHeroSectionProps) {
  return (
    <section
      id="donate-hero-banner"
      className="relative w-full min-h-[700px] lg:min-h-[85vh] bg-[#FAF4E6] text-[#121010] pt-28 sm:pt-32 lg:pt-[110px] pb-12 sm:pb-16 lg:pb-20 px-6 sm:px-10 lg:px-16 xl:px-20 flex items-center overflow-hidden select-none"
    >
      <div className="relative z-10 w-full max-w-[1420px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* ─── Left Column: Give Hope Typography & CTA ─── */}
        <div className="lg:col-span-6 text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.12',
            }}
            className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-normal text-[#000000]"
          >
            Give Hope
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
            className="mt-5 sm:mt-6 text-[#272624]/85 text-[15px] sm:text-[18px] leading-[26px] font-normal max-w-[490px]"
          >
            Your generosity can become part of someone else&apos;s story. In a world of cold transactions, we create quiet, enduring spaces where people are recognized, heard, and held.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-8"
          >
            <FigmaButton onClick={onDonateClick} variant="primary" size="md">
              DONATE NOW
            </FigmaButton>
          </motion.div>
        </div>

        {/* ─── Right Column: Donation box with dollar notes (replaces coin jar) ─── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex justify-center lg:justify-end items-center"
        >
          <img
            src={donationBoxImg}
            alt="Hands dropping dollar bills and coins into a donation box"
            width={1024}
            height={1024}
            className="w-full max-w-[440px] lg:max-w-[540px] h-auto object-contain mix-blend-multiply select-none pointer-events-none"
          />
        </motion.div>
      </div>
    </section>
  );
}

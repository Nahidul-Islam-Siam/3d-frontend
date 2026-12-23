import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FigmaButton from '@/components/common/FigmaButton';
import donationBoxImg from '@/assets/donate/donation-box-dollar.jpg';

interface DonateFinaleSectionProps {
  onDonateClick: () => void;
}

export default function DonateFinaleSection({
  onDonateClick,
}: DonateFinaleSectionProps) {
  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-[#FAF4E6] py-12 sm:py-16 lg:py-20 select-none overflow-hidden">
      <div className="relative w-full bg-[#A009E40D] border-y border-[#A009E4]/15 py-20 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-16 flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle Background Jar Watermark (Right-Aligned matching Figma) */}
        <img
          src={donationBoxImg}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute right-[6%] lg:right-[12%] top-1/2 -translate-y-1/2 w-[300px] lg:w-[380px] aspect-[4/5] object-cover object-[center_55%] rounded-[24px] opacity-20 pointer-events-none select-none"
        />

        <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center text-center space-y-6">
          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.2',
            }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#121010]"
          >
            Your Gift Becomes Part
            <br />
            Of A Story
          </motion.h2>

          {/* Narrative Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
            className="text-[#272624]/80 text-[15px] sm:text-[18px] leading-[26px] font-normal max-w-2xl mx-auto"
          >
            Behind every gift is a person, a moment, and a possibility. Every act of generosity helps make hope possible. When we choose to show up for each other, survival turns into creation.
          </motion.p>

          {/* Action Trigger Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <FigmaButton onClick={onDonateClick} variant="primary" size="md">
              DONATE NOW
            </FigmaButton>

            <FigmaButton
              onClick={() => navigate('/movement')}
              variant="outline"
              size="md"
            >
              JOIN THE MOVEMENT
            </FigmaButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


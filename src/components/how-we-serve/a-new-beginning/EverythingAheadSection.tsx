import { motion } from 'framer-motion';
import aheadImg from '@/assets/how-we-serve/a-new-begining/Rectangle 138.png';

export interface EverythingAheadSectionProps {
  id?: string;
  className?: string;
}

export default function EverythingAheadSection({
  id = 'everything-ahead',
  className = '',
}: EverythingAheadSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] text-[#2C261E] py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 select-none overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[1420px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[24px] sm:rounded-[32px] bg-[#FAF4E6] border border-[#272624]/15 overflow-hidden shadow-[0_8px_30px_rgba(44,36,29,0.05)] group"
        >
          {/* Top Banner Photo */}
          <div className="w-full aspect-[1455/750] overflow-hidden bg-black/5 relative">
            <img
              src={aheadImg}
              alt="Community group joining hands together in celebration of solidarity and hope"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </div>

          {/* Bottom Narrative Card Content */}
          <div className="p-6 sm:p-10 lg:p-14">
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: '1.22',
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#121010] mb-5"
            >
              Here&apos;s To Everything That&apos;s Ahead.
            </h2>

            <div className="space-y-2.5 text-[#746343] font-sans font-normal text-[15px] sm:text-[18px] leading-[26px] max-w-3xl mb-6">
              <p>To the familiar comforts that make a place feel like home.</p>
              <p>To the connections that turn neighbors into friends.</p>
              <p>To the resources that find new purpose.</p>
              <p>To the wonderful things that happen when people bring their ideas, talents, and generosity together.</p>
              <p>A New Beginning is a celebration of all of it.</p>
              <p>
                Not because any one person has all the answers, but because life works beautifully when we recognize how much we have to offer one another.
              </p>
            </div>

            <p
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-[#A009E4] text-[17px] sm:text-[20px] leading-[28px] font-bold tracking-normal"
            >
              Good things grow when we grow together.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

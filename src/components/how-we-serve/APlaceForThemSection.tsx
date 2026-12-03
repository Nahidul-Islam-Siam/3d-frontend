import { motion } from 'framer-motion';
import waveBg from '@/assets/icons/Frame 350.png';

export interface APlaceForThemSectionProps {
  id?: string;
  className?: string;   
}

const tableCards = [
  {
    id: 'seeing-people',
    title: 'It is about seeing people.',
    image: '/who/table-seeing-people.png',
    alt: 'Close-up of eyes seeing each individual with dignity and compassion',
    offsetClass: 'mt-2 sm:mt-6 lg:mt-14',
  },
  {
    id: 'listening',
    title: 'Listening.',
    image: '/who/table-listening.png',
    alt: 'Attentive, compassionate listening in personal conversation',
    offsetClass: 'mt-0',
  },
  {
    id: 'building-relationships',
    title: 'Building relationships.',
    image: '/who/table-building-relationships.png',
    alt: 'Volunteers and community members sharing a warm meal together at the table',
    offsetClass: 'mt-2 sm:mt-4 lg:mt-10',
  },
  {
    id: 'offering-hope',
    title: 'Offering hope.',
    image: '/who/table-offering-hope.png',
    alt: 'Warm, welcoming smile offering sincere hope and human connection',
    offsetClass: 'mt-0',
  },
  {
    id: 'one-conversation',
    title: 'One conversation at a time.',
    image: '/who/table-one-conversation.png',
    alt: 'Holding hands across the table in deep empathy, love, and care',
    offsetClass: 'mt-2 sm:mt-6 lg:mt-14',
  },
];

export default function APlaceForThemSection({
  id = 'a-place-for-them',
  className = '',
}: APlaceForThemSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] pt-16 sm:pt-20 lg:pt-24 pb-4 sm:pb-6 lg:pb-8 overflow-hidden select-none ${className}`}
    >
      {/* ─── Section Header (Matching Figma Image 2) ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-[824px] mx-auto mb-8 sm:mb-10 lg:mb-12 px-4"
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#121010',
            lineHeight: '1.15',
          }}
          className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-normal mb-3 sm:mb-4"
        >
          A Place At The Table
        </h2>
        <p
          style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
          className="text-[15px] sm:text-[18px] leading-[26px] text-[#746343] font-normal"
        >
          Sometimes hope begins with a meal.
        </p>
      </motion.div>

      {/* ─── Undulating Wave Container with 5 Photos ─── */}
      <div className="relative w-full pt-28 sm:pt-36 lg:pt-48 pb-28 sm:pb-36 lg:pb-44 px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* ─── Undulating Wave Container Background Layer (values-wave-bg.png) ─── */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <img
            src={waveBg}
            alt=""
            className="w-full h-full object-fill object-center"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1420px] mx-auto">
        
        {/* ─── Top Row: Headline & Narrative Principle ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start justify-between">
          
          {/* Left Column: Bold Headline */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: '#272624',
                lineHeight: '1.22',
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal max-w-[680px]"
            >
              No one should have to wonder if there is a place for them.
            </h2>
          </motion.div>

          {/* Right Column: Right-Aligned Narrative Card with Dashed Divider */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center pt-1"
          >
            <div className="flex flex-col items-start lg:items-end text-left lg:text-right w-full max-w-[478px] space-y-3">
              <p
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                className="text-[15px] sm:text-[18px] text-[#746343] font-normal leading-[26px]"
              >
                Every meal we share is an opportunity to restore dignity, create connection, and remind someone they are not alone.
              </p>

              <div className="w-full max-w-[311px] h-2 border-y border-dashed border-[#746343]/40 my-1" />

              <p
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                className="text-[15px] sm:text-[18px] text-[#746343]/80 font-normal leading-[26px]"
              >
                For us, serving a meal is never simply about food.
              </p>
            </div>
          </motion.div>

        </div>

        {/* ─── Bottom Row: 5 Organic Staggered Narrative Photo Cards (Up/Down Alternating) ─── */}
        <div className="mt-16 sm:mt-20 lg:mt-24 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-7 items-start">
          {tableCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.75,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`w-full ${card.offsetClass} ${idx === 4 ? 'col-span-2 sm:col-span-1 max-w-[220px] sm:max-w-none mx-auto sm:mx-0' : ''}`}
            >
              <div className="group flex flex-col transition-transform duration-300 hover:-translate-y-1">
                {/* Card Photo Container */}
                <div className="relative w-full aspect-[250/203] rounded-[16px] overflow-hidden bg-[#ECE0D0] shadow-[0_10px_28px_rgba(44,36,29,0.08)]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Caption Underneath */}
                <p
                  style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                  className="mt-3 sm:mt-3.5 text-[15px] sm:text-[18px] font-normal text-[#0B0B0A] text-left leading-[26px] tracking-normal"
                >
                  {card.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  </section>
  );
}


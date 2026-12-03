import { motion } from 'framer-motion';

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
    offsetClass: 'mt-2 sm:mt-4 lg:mt-8',
  },
  {
    id: 'listening',
    title: 'Listening.',
    image: '/who/table-listening.png',
    alt: 'Attentive, compassionate listening in personal conversation',
    offsetClass: 'mt-0 sm:mt-1 lg:mt-2',
  },
  {
    id: 'building-relationships',
    title: 'Building relationships.',
    image: '/who/table-building-relationships.png',
    alt: 'Volunteers and community members sharing a warm meal together at the table',
    offsetClass: 'mt-2 sm:mt-4 lg:mt-8',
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
    offsetClass: 'mt-2 sm:mt-4 lg:mt-8',
  },
];

export default function APlaceForThemSection({
  id = 'a-place-for-them',
  className = '',
}: APlaceForThemSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] pt-6 sm:pt-8 lg:pt-10 pb-4 sm:pb-6 lg:pb-8 overflow-hidden select-none ${className}`}
    >
      {/* ─── Section Header (Matching Figma Image 2) ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-2xl mx-auto mb-0 sm:mb-2 px-4"
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#121010',
            lineHeight: '1.2',
          }}
          className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight mb-2 sm:mb-2.5"
        >
          A Place At The Table
        </h2>
        <p className="text-xs sm:text-[13.5px] text-[#746343] font-sans">
          Sometimes hope begins with a meal.
        </p>
      </motion.div>

      {/* ─── Undulating Wave Container with 5 Photos ─── */}
      <div className="relative w-full pt-24 sm:pt-28 lg:pt-32 pb-24 sm:pb-28 lg:pb-32 px-4 sm:px-10 lg:px-16">
        {/* ─── Undulating Wave Container Background Layer (values-wave-bg.png) ─── */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <img
            src="/who/values-wave-bg.png"
            alt=""
            className="w-full h-full object-fill object-center"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto">
        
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
                lineHeight: 'normal',
              }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight max-w-2xl"
            >
              No one should have to wonder if there is a place for them.
            </h2>
          </motion.div>

          {/* Right Column: Centered Narrative Card with Dotted Divider */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end text-center lg:text-center justify-center pt-2"
          >
            <div className="flex flex-col items-center text-center max-w-sm sm:max-w-md space-y-3">
              <p
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                className="text-[13px] sm:text-[14px] text-[#746343] font-normal leading-relaxed"
              >
                Every meal we share is an opportunity to restore dignity, create connection, and remind someone they are not alone.
              </p>

              <div className="w-full max-w-[280px] border-t border-dotted border-[#D4C3A3] my-2" />

              <p
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                className="text-[12.5px] sm:text-[13.5px] text-[#746343] font-normal leading-relaxed"
              >
                For us, serving a meal is never simply about food.
              </p>
            </div>
          </motion.div>

        </div>

        {/* ─── Bottom Row: 5 Organic Staggered Narrative Photo Cards (Up/Down Alternating) ─── */}
        <div className="mt-10 sm:mt-12 lg:mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5 lg:gap-5 xl:gap-6 items-start">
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
                <div className="relative w-full aspect-square rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#ECE0D0] shadow-[0_10px_28px_rgba(44,36,29,0.08)]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Caption Underneath */}
                <p
                  style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                  className="mt-3 sm:mt-3.5 text-xs sm:text-[13px] lg:text-[13.5px] font-normal text-[#594B3C] text-left leading-snug tracking-normal"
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


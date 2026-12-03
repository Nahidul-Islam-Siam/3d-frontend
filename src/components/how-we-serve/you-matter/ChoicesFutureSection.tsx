import { motion } from 'framer-motion';

const choices = [
  {
    step: '01',
    action: 'CHOOSE',
    meaning: 'AWARENESS OF AGENCY',
  },
  {
    step: '02',
    action: 'RESPOND',
    meaning: 'CONSTRUCTIVE REACTION',
  },
  {
    step: '03',
    action: 'GROW',
    meaning: 'ROOTED RESILIENCE',
  },
  {
    step: '04',
    action: 'MOVE FORWARD',
    meaning: 'PURPOSEFUL STEPS',
  },
];

export default function ChoicesFutureSection() {
  return (
    <section 
      id="choices-future"
      className="relative w-full bg-[#FAF4E6] text-[#2C261E] py-20 sm:py-24 lg:py-28 px-6 sm:px-12 lg:px-20 xl:px-28 select-none overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1420px] mx-auto flex flex-col items-center text-center">
        
        {/* ─── Part 1: Headline & Subtitle ─── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto space-y-3.5 mb-14 sm:mb-16 lg:mb-20"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.22',
            }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#121010]"
          >
            Our choices help shape
            <br className="hidden sm:inline" /> our future.
          </h2>
          <p className="text-[#121010]/80 text-[15px] sm:text-[18px] leading-[26px] font-sans max-w-2xl mx-auto pt-1">
            While none of us can control every circumstance we encounter, we can learn healthy ways to respond, grow, and move forward.
          </p>
        </motion.div>

        {/* ─── Part 2: 4 Decision Step Columns (Figma 1:1) ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full max-w-[1160px] mx-auto mb-16 sm:mb-20 lg:mb-24">
          {choices.map((choice, idx) => (
            <motion.div
              key={choice.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center justify-center py-10 sm:py-12 px-6 rounded-[16px] bg-[#A009E4]/[0.02] border border-[#A009E4]/20 transition-all duration-300 hover:border-[#A009E4]/45 hover:bg-[#A009E4]/[0.04]"
            >
              {/* Step Number */}
              <span
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-base sm:text-lg font-bold tracking-wider text-[#A009E4] mb-5 block"
              >
                {choice.step}
              </span>

              {/* Action Title */}
              <h3
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#A009E4] uppercase leading-none mb-2.5"
              >
                {choice.action}
              </h3>

              {/* Meaning / Agency */}
              <p
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#121010] uppercase"
              >
                {choice.meaning}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ─── Part 3: Climax Reveal ("YOU MATTER.") ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto space-y-6 sm:space-y-8"
        >
          <div className="space-y-2 max-w-2xl mx-auto">
            <p className="text-[#121010]/80 text-[15px] sm:text-[18px] leading-[26px] font-sans">
              When young people are equipped with healthy values, supportive relationships, and practical life skills, amazing outcomes become possible.
            </p>
            <p className="text-[#121010]/80 text-[15px] sm:text-[18px] font-sans font-normal pt-1">
              Every lesson points back to one simple truth:
            </p>
          </div>

          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold tracking-tight text-[#A009E4] uppercase leading-none select-none"
          >
            YOU MATTER.
          </h2>
        </motion.div>

      </div>
    </section>
  );
}

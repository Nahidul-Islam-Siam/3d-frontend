import { motion } from 'framer-motion';
import { Smile, HelpCircle, Flame, Award } from 'lucide-react';

const dimensions = [
  {
    icon: Smile,
    title: 'JOY',
    description: 'The laughter, the shared songs, and the tender beauty carried gently in memory through long winters.',
    staggerClass: 'lg:mt-0',
  },
  {
    icon: HelpCircle,
    title: 'QUESTIONS',
    description: 'The quiet wonderings of the soul when the house is still, seeking meaning, belonging, and an anchor.',
    staggerClass: 'lg:mt-16',
  },
  {
    icon: Flame,
    title: 'CHALLENGES',
    description: 'The silent, exhausting battles fought without witnesses behind locked doors, where courage is simply breathing.',
    staggerClass: 'lg:mt-4',
  },
  {
    icon: Award,
    title: 'VICTORIES',
    description: 'The quiet, monumental resilience that woke up this morning, stood up, and decided to keep going.',
    staggerClass: 'lg:mt-16',
  },
];

export default function CarryingAStorySection() {
  return (
    <section 
      id="carrying-a-story"
      className="relative w-full bg-[#FAF4E6] text-[#2C261E] py-16 sm:py-24 px-6 sm:px-12 lg:px-20 xl:px-28 select-none overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1420px] mx-auto">
        
        {/* ─── Top Eyebrow Section Title ─── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[668px] mx-auto mb-16 sm:mb-20"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.15',
            }}
            className="text-4xl sm:text-5xl lg:text-[64px] font-semibold text-[#121010] tracking-normal mb-2.5"
          >
            Stories That Save Lives
          </h2>
          <p
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
            className="text-[#746343] text-[15px] sm:text-[18px] leading-[26px] font-normal"
          >
            Sometimes hope begins with one conversation.
          </p>
        </motion.div>

        {/* ─── Main Headline ─── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[682px] mb-12 sm:mb-16"
        >
          <h3
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.22',
            }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#272624]/80"
          >
            Every person you meet is
            <br />
            carrying a story.
          </h3>
        </motion.div>

        {/* ─── 4 Staggered Story Cards ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start pb-12 sm:pb-16">
          {dimensions.map((dim, idx) => {
            const Icon = dim.icon;
            return (
              <motion.div
                key={dim.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative group rounded-[24px] bg-[#FAF4E6] border border-[#A009E4]/15 p-6 flex flex-col justify-between min-h-[272px] hover:border-[#A009E4]/45 hover:bg-white/60 transition-all duration-300 ${dim.staggerClass}`}
              >
                <div className="mb-6">
                  <Icon className="w-8 h-8 text-[#A009E4]" strokeWidth={1.75} />
                </div>

                <div>
                  <h4 
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-[22px] sm:text-[24px] font-bold leading-none tracking-normal text-[#A009E4] mb-4 uppercase"
                  >
                    {dim.title}
                  </h4>

                  <p className="text-[#272624] text-[15px] sm:text-[16px] leading-[24px] font-sans font-normal">
                    {dim.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ─── Centered Narrative Block ─── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[965px] mx-auto text-center space-y-2 pt-8 sm:pt-12"
        >
          <p className="text-[#272624]/80 text-[15px] sm:text-[18px] leading-[32px] sm:leading-[37px] font-sans">
            At Live Achieve Believe, we believe stories remind us that we are never as alone as we think we are.
          </p>
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-[#A009E4] text-[15px] sm:text-[18px] leading-[32px] sm:leading-[37px] font-bold"
          >
            That is why we created Suicide Awareness Showdown: Where Are You Now? Letters to Etcetera.
          </p>
          <p className="text-[#272624]/80 text-[15px] sm:text-[18px] leading-[32px] sm:leading-[37px] font-sans">
            Not simply to tell a story. But to create an experience that reminds people hope is always worth pursuing, conversations are always worth having, and every life has immeasurable value.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

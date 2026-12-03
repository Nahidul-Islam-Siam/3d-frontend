import { motion } from 'framer-motion';

const audienceRow1 = [
  'Students',
  'Parents',
  'Educators',
  'Mental Health Professionals',
  'Veterans',
];

const audienceRow2 = [
  'First Responders',
  'Churches',
  'Businesses',
  'Community Leaders',
];

export default function SanctuaryClimaxSection() {
  return (
    <section 
      id="sanctuary-climax"
      className="relative w-full bg-[#FAF4E6] text-[#2C261E] py-20 sm:py-28 lg:py-36 px-6 sm:px-12 lg:px-20 xl:px-28 select-none overflow-hidden flex flex-col justify-center"
    >
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            lineHeight: '1.22',
          }}
          className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#272624] max-w-[518px] mb-10 sm:mb-12"
        >
          Who Is This Sanctuary
          <br />
          Built For?
        </motion.h2>

        {/* ─── Audience Pills ─── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-3.5 mb-10 sm:mb-12"
        >
          {/* Row 1 */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {audienceRow1.map((item, idx) => (
              <div key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                <span className="px-5 py-2.5 rounded-full bg-[#272624]/5 text-[#A009E4] text-[15px] sm:text-[16px] leading-[24px] font-sans font-medium select-none">
                  {item}
                </span>
                {idx < audienceRow1.length - 1 && (
                  <span className="text-[#A009E4]/60 text-sm select-none">·</span>
                )}
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {audienceRow2.map((item, idx) => (
              <div key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                <span className="px-5 py-2.5 rounded-full bg-[#272624]/5 text-[#A009E4] text-[15px] sm:text-[16px] leading-[24px] font-sans font-medium select-none">
                  {item}
                </span>
                {idx < audienceRow2.length - 1 && (
                  <span className="text-[#A009E4]/60 text-sm select-none">·</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ─── Double Dashed Divider ─── */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[518px] my-4"
        >
          <div className="w-full h-2 border-y border-dashed border-[#746343]/40" />
        </motion.div>

        {/* ─── Climax: YOU. ─── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="my-8 sm:my-10"
        >
          <span
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-5xl sm:text-6xl lg:text-[64px] font-semibold tracking-normal text-[#A009E4] select-none leading-none"
          >
            YOU.
          </span>
        </motion.div>

        {/* ─── Subtitle & Credo ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 max-w-[560px] mx-auto"
        >
          <p className="text-[#272624] text-[15px] sm:text-[16px] leading-[24px] font-sans font-normal">
            Before your profession. Before your title. Before how others see you.
          </p>
          <p 
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-[#746343] font-bold text-[15px] sm:text-[16px] leading-[24px]"
          >
            &ldquo;You are a person. A person with a story. A person who matters.
            <br />
            A person who deserves hope.&rdquo;
          </p>

          <div className="pt-4 space-y-2 text-[#272624] text-[15px] sm:text-[16px] leading-[24px] font-sans font-normal">
            <p>Every story has the power to change another.</p>
            <p>Every conversation has the power to restore hope.</p>
            <p>Every act of kindness has the power to remind someone they matter.</p>
          </div>

          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-[#A009E4] text-[17px] sm:text-[19px] leading-[28px] font-bold pt-4"
          >
            The next chapter of someone else&apos;s story...
            <br />
            may begin with us.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

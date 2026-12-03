import { motion } from 'framer-motion';

const stackCards = [
  {
    role: 'PARENTS',
    action: 'Who sit a little longer at the dinner table',
  },
  {
    role: 'FRIENDS',
    action: 'Who send the text they were hesitating to send',
  },
  {
    role: 'TEACHERS',
    action: 'Who notice the quiet student in the third row',
  },
  {
    role: 'COMMUNITIES',
    action: 'Where vulnerability is greeted with dignity',
  },
];

export default function WhenCurtainClosesSection() {
  return (
    <section 
      id="when-the-curtain-closes"
      className="relative w-full bg-[#A009E40D] text-[#2C261E] py-20 sm:py-28 px-6 sm:px-12 lg:px-16 xl:px-20 select-none overflow-hidden border-y border-[#A009E4]/15"
    >
      <div className="relative z-10 w-full max-w-[1420px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* ─── Left Column: Theatrical Narrative ─── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-5"
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: '1.22',
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#121010]"
            >
              When The Curtain Closes.
            </h2>

            <div className="space-y-4 max-w-xl text-[#272624]/80 text-[15px] sm:text-[18px] leading-[26px] font-sans font-normal">
              <p>
                The experience is only beginning.
              </p>
              <p>
                The purpose was never the stage. The purpose is the kitchen tables, the school hallways, the late-night text messages, and the silent corners where life happens.
              </p>
              <p>
                Ordinary people choose to care more intentionally.
              </p>
            </div>
          </motion.div>

          {/* ─── Right Column: 4 Cards ─── */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 sm:gap-4">
            {stackCards.map((card, idx) => (
              <motion.div
                key={card.role}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative w-full max-w-[614px] lg:ml-auto rounded-[24px] bg-[#C4BDAD]/10 backdrop-blur-sm border border-[#A009E4]/15 px-7 sm:px-8 py-5 sm:py-6 min-h-[115px] sm:min-h-[130px] flex flex-col justify-center shadow-[0_4px_16px_rgba(160,9,228,0.03)] hover:border-[#A009E4]/45 hover:bg-white/40 transition-all duration-300"
              >
                <div className="flex flex-col gap-1.5">
                  <h3
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-[20px] sm:text-[24px] lg:text-[26px] font-semibold tracking-normal text-[#272624] group-hover:text-[#A009E4] transition-colors uppercase"
                  >
                    {card.role}
                  </h3>
                  <p className="text-[#272624]/80 text-[15px] sm:text-[18px] leading-[26px] font-sans font-normal">
                    {card.action}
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

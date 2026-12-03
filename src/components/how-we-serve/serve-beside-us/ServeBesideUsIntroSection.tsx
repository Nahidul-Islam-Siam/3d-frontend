import { motion } from 'framer-motion';

const fourPills = [
  { label: 'Show up.', id: 'show-up' },
  { label: 'Serve.', id: 'serve' },
  { label: 'Listen.', id: 'listen' },
  { label: 'Care.', id: 'care' },
];

export interface ServeBesideUsIntroSectionProps {
  id?: string;
  className?: string;
}

export default function ServeBesideUsIntroSection({
  id = 'serve-beside-us-intro',
  className = '',
}: ServeBesideUsIntroSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] text-[#2C261E] py-16 sm:py-20 lg:py-28 px-6 sm:px-12 lg:px-16 xl:px-20 select-none overflow-hidden ${className}`}
    >
      <div className="relative z-10 w-full max-w-[1420px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        
        {/* Left Column: Title & Manifesto Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center max-w-[790px]"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.22',
            }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#272624] mb-4"
          >
            Serve Beside Us
          </h2>

          <p
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
            className="text-[#272624] text-[15px] sm:text-[18px] leading-[26px] font-normal mb-5"
          >
            Sometimes purpose begins with saying yes.
          </p>

          <div
            style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
            className="space-y-4 text-[#272624] text-[15px] sm:text-[18px] leading-[26px] font-normal"
          >
            <p>
              You don&apos;t have to be extraordinary to make an extraordinary difference.<br className="hidden sm:inline" />
              You simply have to be willing.
            </p>
            <p>
              Our volunteers come from every walk of life. Students, parents, veterans, teachers, business owners, retirees, artists, churches, and neighbors serve together with one shared purpose: helping people experience dignity, compassion, and hope.
            </p>
          </div>
        </motion.div>

        {/* Right Column: 4 Pill Badges (2x2 Grid) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-start lg:justify-end"
        >
          <div className="grid grid-cols-2 gap-4 sm:gap-5 w-full max-w-[390px]">
            {fourPills.map((pill, i) => (
              <motion.div
                key={pill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center min-h-[52px] py-2.5 px-5 rounded-full bg-[#A009E4]/5 hover:bg-[#A009E4]/10 transition-all duration-300"
              >
                <span
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-[#A009E4] font-bold text-[20px] sm:text-[24px] leading-none"
                >
                  {pill.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

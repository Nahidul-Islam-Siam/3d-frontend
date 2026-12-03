import { motion } from "framer-motion";
import frame350Wave from "@/assets/icons/Frame 350.png";

interface ValueCard {
  title: string;
  description: string;
}

const valueCards: ValueCard[] = [
  {
    title: "LIVE.",
    description:
      "To live is more than simply existing. It is discovering meaning, embracing possibility, and recognizing that your life has value. We believe everyone deserves the opportunity to live with dignity, purpose, connection, and hope.",
  },
  {
    title: "ACHIEVE.",
    description:
      "Achievement looks different for everyone. Sometimes it’s reaching a long-awaited milestone. Sometimes it’s taking one courageous step forward. Sometimes it’s discovering a strength you didn’t know you possessed. We believe progress matters, possibilities deserve to be explored, and every meaningful step is worth celebrating.",
  },
  {
    title: "BELIEVE.",
    description:
      "Belief is where possibility begins. It is the courage to imagine something beyond what we can see today. It is recognizing the potential within ourselves and others. And sometimes, it is having someone believe in us until we are ready to believe in ourselves.",
  },
];

interface OurNameIsOurInvitationSectionProps {
  id?: string;
  className?: string;
}

export function OurNameIsOurInvitationSection({
  id = "our-name-is-our-invitation",
  className = "",
}: OurNameIsOurInvitationSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] py-16 sm:py-24 md:py-28 lg:py-36 overflow-hidden select-none ${className}`}
    >
      {/* ─── Wave Container Background Layer (Frame 350.png) ─── */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <img
          src={frame350Wave}
          alt=""
          className="w-full h-full object-fill object-center"
        />
      </div>

      {/* ─── Foreground Content ─── */}
      <div className="relative z-10 max-w-[1420px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-12 lg:mb-14"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#0B0B0A",
              lineHeight: "1.2",
            }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal"
          >
            Our Name Is Our Invitation.
          </h2>
        </motion.div>

        {/* 3 Core Cards: LIVE, ACHIEVE, BELIEVE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 max-w-[1420px] mx-auto mb-10 sm:mb-12">
          {valueCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#A009E40D] border border-[#A009E4] rounded-[24px] p-6 flex flex-col justify-start gap-4"
            >
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: "#0B0B0A",
                }}
                className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight"
              >
                {card.title}
              </h3>
              <div className="w-full h-px bg-[#A009E4]" />
              <p className="font-sans text-[15px] sm:text-[18px] text-[#746343] leading-[26px]">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <div className="bg-[#A009E40D] rounded-[8px] p-4 text-center">
            <p
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="font-serif text-[18px] sm:text-[22px] lg:text-[24px] leading-tight text-[#A009E4] font-bold"
            >
              LIVE with purpose. ACHIEVE with determination. BELIEVE in
              what&apos;s possible.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default OurNameIsOurInvitationSection;

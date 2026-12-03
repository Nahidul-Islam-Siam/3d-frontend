import { motion } from "framer-motion";
import FigmaButton from "@/components/common/FigmaButton";

interface PlaceForYouCardSectionProps {
  id?: string;
  className?: string;
}

export default function PlaceForYouCardSection({
  id = "place-for-you-card",
  className = "",
}: PlaceForYouCardSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] pt-12 sm:pt-16 pb-20 sm:pb-28 lg:pb-36 px-6 sm:px-10 lg:px-16 overflow-hidden select-none ${className}`}
    >
      <div className="w-full max-w-[1420px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[32px] sm:rounded-[56px] px-6 sm:px-12 lg:px-[75px] py-14 sm:py-[75px] lg:min-h-[580px] flex flex-col justify-center overflow-hidden bg-[#A009E4]/90"
        >
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Title */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: "1.22",
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#F6F6F6] tracking-normal mb-5 max-w-[458px] text-center"
            >
              There&apos;s a Place for
              <br />
              You Here.
            </h2>

            {/* Subtitle */}
            <div className="mb-12 sm:mb-16 lg:mb-[76px] text-center">
              <p
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="font-serif text-[20px] sm:text-[24px] text-white/80 font-bold leading-[1.32]"
              >
                Live Achieve Believe, Inc.
                <br />
                People Matter. Always.
              </p>
            </div>

            {/* 3 FigmaButton Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:gap-5 w-full">
              <FigmaButton
                to="/how-we-serve"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Discover How We Serve
              </FigmaButton>

              <FigmaButton
                to="/experience-the-story"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Experience The Production
              </FigmaButton>

              <FigmaButton
                to="/join-the-movement"
                variant="outline-white"
                size="md"
                className="!border-white/80 !text-white !bg-transparent hover:!bg-white/10 !shadow-none !backdrop-blur-none"
              >
                Become Part Of The Story
              </FigmaButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

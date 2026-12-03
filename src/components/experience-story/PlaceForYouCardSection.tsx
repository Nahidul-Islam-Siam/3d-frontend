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
      <div className="w-full max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[32px] sm:rounded-[40px] px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-20 overflow-hidden"
          style={{
            backgroundColor: "#A009E4",
          }}
        >
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Title */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: "100%",
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#F6F6F6] tracking-normal mb-4 sm:mb-5 max-w-xl text-center"
            >
              There&apos;s a Place for
              <br />
              You Here.
            </h2>

            {/* Subtitle */}
            <div className="mb-8 sm:mb-10 text-center">
              <p className="font-sans text-[15px] sm:text-[18px] leading-[24px] text-[#F5F1E8] font-normal opacity-95">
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

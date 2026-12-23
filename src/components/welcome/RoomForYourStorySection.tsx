import { motion } from "framer-motion";
import volunteersImage from "@/assets/welcome/image 107.png";

interface RoomForYourStorySectionProps {
  id?: string;
  className?: string;
}

export function RoomForYourStorySection({
  id = "room-for-your-story",
  className = "",
}: RoomForYourStorySectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#A009E40D] border-y border-[#A009E40D] pt-14 pb-12 lg:pb-0 px-6 sm:px-10 lg:px-16 xl:px-20 select-none overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[1420px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          {/* ─── Left Column: Story Copy ─── */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center lg:pb-14"
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: "#272624",
                lineHeight: "100%",
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal mb-5 sm:mb-6 max-w-[536px]"
            >
              Now There&apos;s Room for
              <br />
              Your Story
            </h2>

            <div className="space-y-4 max-w-[707px] font-sans text-[15px] sm:text-[18px] text-[#121010]/80 leading-[24px] mb-6">
              <p>
                You don&apos;t have to be famous, wealthy, or have all the
                answers to make a difference.
              </p>
              <p>
                You can offer your time. Share your talents. Open a door. Make an
                introduction. Give what you can. Or simply choose to show up for
                someone.
              </p>
              <p>
                We don&apos;t believe everyone has to do everything. We believe
                everyone can do something. And together, those somethings can
                change lives.
              </p>
            </div>

            {/* Taglines */}
            <div className="space-y-2">
              <p
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="italic text-[18px] sm:text-[22px] leading-[24px] text-[#A009E4]/80 font-medium"
              >
                There&apos;s a Place for You Here.
              </p>
              <p
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="italic text-[16px] sm:text-[18px] leading-[24px] text-[#121010]/80 font-semibold"
              >
                Think Higher. Feel Deeper. Act with Purpose.
              </p>
              <p className="font-sans text-[13px] sm:text-[14px] tracking-wide text-[#121010]/60 font-medium">
                Live Achieve Believe, Inc. | People Matter. Always.
              </p>
            </div>
          </motion.div>

          {/* ─── Right Column: Volunteers Cutout (Flush with Bottom) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end items-end self-end"
          >
            <img
              src={volunteersImage}
              alt="Volunteers pointing up with smiling faces - Now There's Room for Your Story"
              className="w-full max-w-[540px] sm:max-w-[580px] lg:max-w-[620px] xl:max-w-[660px] h-auto block object-contain object-bottom select-none pointer-events-none"
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default RoomForYourStorySection;

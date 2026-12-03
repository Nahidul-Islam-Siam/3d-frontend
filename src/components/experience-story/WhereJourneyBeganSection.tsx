import { motion } from "framer-motion";
import subtractImg from "@/assets/experience-story/Subtract.png";

export interface WhereJourneyBeganSectionProps {
  id?: string;
  className?: string;
  customImage?: string;
}

export default function WhereJourneyBeganSection({
  id = "where-the-journey-began",
  className = "",
  customImage,
}: WhereJourneyBeganSectionProps) {
  const imageSrc = customImage || subtractImg;

  return (
    <section
      id={id}
      className={`relative w-full mt-14 sm:mt-20 bg-[#A009E40D] border border-[#A009E4]/15 rounded-[32px] lg:rounded-[50px] pt-14 lg:pt-20 pb-24 sm:pb-28 lg:pb-32 px-6 sm:px-10 lg:px-16 xl:px-20 scroll-mt-24 select-none ${className}`}
    >
      <div className="w-full max-w-[1420px] mx-auto">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#272624] tracking-normal leading-none mb-12 sm:mb-14 text-left"
        >
          Where the Journey Began
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-start">
          
          {/* ─── Left Column: Sticky Pinned Container (Sticks while right story scrolls) ─── */}
          <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-24 xl:top-28 z-20 self-start">
            <div className="relative isolate w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[410px] xl:max-w-[450px] mx-auto lg:mx-0 group">
              {/* Orange Geometric Accent Card (Behind) */}
              <div 
                className="absolute -top-3 -bottom-3 -left-4 sm:-left-6 right-8 sm:right-10 bg-[#A009E4] rounded-[24px] sm:rounded-[32px] z-0 transform -rotate-1 shadow-md transition-transform duration-300 group-hover:-rotate-2" 
                aria-hidden="true"
              />

              {/* Single Static Image Container */}
              <div className="relative z-10 w-full aspect-[635/912] drop-shadow-[0_16px_36px_rgba(0,0,0,0.12)]">
                <img
                  src={imageSrc}
                  alt="Founder sitting by the window reflecting on the journey"
                  className="w-full h-full object-contain block select-none pointer-events-none"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Floating Quote Callout (Bottom-Right Overlap) */}
              <div
                className="absolute -bottom-8 -right-2 sm:-bottom-10 sm:-right-6 z-30 bg-[#FFFDF9]/95 backdrop-blur-md border border-[#A009E4]/15 shadow-[0_14px_36px_rgba(0,0,0,0.1)] rounded-xl sm:rounded-2xl p-4 sm:p-5 max-w-[300px] sm:max-w-[386px]"
              >
                <div className="border-l-[3.5px] border-[#A009E4] pl-3.5 sm:pl-4">
                  <p className="font-serif text-[17px] sm:text-[22px] text-[#121010]/80 font-medium leading-tight">
                    Your circumstances may be part of your story, but they do not have to determine its ending.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Right Column: Story Narrative ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 xl:col-span-7 flex flex-col text-left space-y-4 sm:space-y-5 text-[#121010]/80 font-sans text-[15px] sm:text-[18px] leading-[24px] max-w-[685px]"
          >
            {/* Opening Chapter */}
            <div className="space-y-2.5">
              <p>
                Long before Live Achieve Believe became an organization, its founder was discovering the meaning of perseverance, compassion, and faith.
              </p>
              <p>
                At just ten years old, she experienced the profound loss of someone who had been a pillar in her life. Someone whose presence had represented love, strength, and stability.
              </p>
              <p>
                It was a life-changing moment at an age when the world should have felt full of endless possibilities.
              </p>
            </div>

            {/* Subheading 1 */}
            <h3 className="font-serif font-bold text-[22px] sm:text-[24px] leading-none text-[#121010]/80 pt-1">
              But her journey was only beginning.
            </h3>

            {/* Missionary & Hardship */}
            <div className="space-y-2.5">
              <p>
                By the age of eleven, she had stepped into the world of foreign missionary service, walking alongside individuals navigating mental-health challenges while learning to navigate struggles of her own.
              </p>
              <p>
                Over the years, life would take her through circumstances that few could imagine.
              </p>
            </div>

            {/* Personal Seasons (With delicate dividers) */}
            <div className="space-y-2 pt-0.5 max-w-[470px]">
              <div className="border-b border-[#E8DFC9] pb-2 font-serif font-medium text-[16px] sm:text-[18px] leading-[24px] text-[#121010]/80">
                <p>She experienced homelessness.</p>
              </div>
              <div className="border-b border-[#E8DFC9] pb-2 font-serif font-medium text-[16px] sm:text-[18px] leading-[24px] text-[#121010]/80">
                <p>She knew what it meant to be hungry.</p>
              </div>
              <div className="border-b border-[#E8DFC9] pb-2 font-serif font-medium text-[16px] sm:text-[18px] leading-[24px] text-[#121010]/80">
                <p>
                  She endured significant abuse and faced seasons when the road ahead seemed uncertain.
                </p>
              </div>
              <p className="pt-1">
                Yet even in those difficult chapters, she continued searching for ways to move forward.
              </p>
            </div>

            {/* Subheading 2 */}
            <h3 className="font-serif font-bold text-[22px] sm:text-[24px] leading-none text-[#121010]/80 pt-2">
              Her faith became an anchor.
            </h3>

            <div className="space-y-2.5">
              <p>
                By the age of eleven, she had stepped into the world of foreign missionary service, walking alongside individuals navigating mental-health challenges while learning to navigate struggles of her own.
              </p>
              <p>
                Over the years, life would take her through circumstances that few could imagine.
              </p>
            </div>

            {/* Three Pillars: Prayer, Reading, Exercise */}
            <div className="space-y-3 pt-1">
              <div className="border-b border-[#E8DFC9] pb-3">
                <p className="font-semibold text-[#141414] mb-0.5">Prayer</p>
                <p>Prayer offered moments of peace and connection with God.</p>
              </div>
              <div className="border-b border-[#E8DFC9] pb-3">
                <p className="font-semibold text-[#141414] mb-0.5">Reading</p>
                <p>Reading opened doors to understanding, reflection, and possibilities beyond her circumstances.</p>
              </div>
              <div className="border-b border-[#E8DFC9] pb-3">
                <p className="font-semibold text-[#141414] mb-0.5">Exercise</p>
                <p>Exercise became an outlet for releasing stress, regaining focus, and strengthening her resolve.</p>
              </div>
            </div>

            {/* Lessons & Growth */}
            <div className="space-y-3.5 pt-2">
              <p>
                Step by step, she learned that moving through a difficult season did not mean having every answer. Sometimes it meant finding the courage to take the next step, even when the entire path was not yet visible.
              </p>
              <p>
                And somewhere along that journey, a belief began to grow stronger.
              </p>
              <div className="border-b border-[#E8DFC9] pb-4">
                <p>
                  The little girl who encountered grief so early in life would grow into a woman whose heart remained open to the needs of others.
                </p>
              </div>
            </div>

            {/* Closing Manifesto */}
            <div className="space-y-2 pt-2 text-[#222222] font-medium">
              <p>A woman who understood that dignity matters.</p>
              <p>That kindness matters.</p>
              <p>That hope matters.</p>
              <p className="text-[#444444] font-normal pt-1">
                And that sometimes the smallest gesture can remind someone of their own strength.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";

interface NeedSomeoneToTalkToSectionProps {
  id?: string;
  className?: string;
}

export function NeedSomeoneToTalkToSection({
  id = "need-someone-to-talk-to",
  className = "",
}: NeedSomeoneToTalkToSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#A009E40D] py-10 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 select-none overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[1080px] mx-auto flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full mx-auto px-6 sm:px-12 lg:px-16 py-10 sm:py-14 rounded-[28px] sm:rounded-[36px]   overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Heading */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: "100%",
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#121010] mb-5 sm:mb-6"
            >
              Need Someone to Talk To?
            </h2>

            {/* Supportive Copy & Lifeline Contacts */}
            <div className="max-w-[731px] mx-auto space-y-4 font-sans text-[15px] sm:text-[18px] text-[#121010]/80 leading-[24px] font-normal">
              <p>
                If you&apos;re experiencing emotional distress or a mental-health crisis in
                the United States, call or{" "}
                <a
                  href="sms:988"
                  className="font-bold text-[#121010] hover:text-[#A009E4] transition-colors"
                >
                  text 988
                </a>{" "}
                to connect with the Suicide &amp; Crisis Lifeline.
              </p>

              <p>
                Veterans and service members can{" "}
                <a
                  href="tel:988"
                  className="font-bold text-[#121010] hover:text-[#A009E4] transition-colors"
                >
                  call 988
                </a>{" "}
                and press 1, or{" "}
                <a
                  href="sms:838255"
                  className="font-bold text-[#121010] hover:text-[#A009E4] transition-colors"
                >
                  text 838255
                </a>
                , to reach the Veterans Crisis Line.
              </p>

              <p>
                If you or someone else is in immediate danger,{" "}
                <a
                  href="tel:911"
                  className="text-[#121010]/80 hover:text-[#A009E4] transition-colors"
                >
                  call 911
                </a>
                .
              </p>
            </div>

            {/* Italic Affirmation Note in Primary Purple */}
            <p
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="italic text-[20px] sm:text-[24px] leading-[24px] font-bold text-[#A009E4]/80 mt-6 sm:mt-7"
            >
              Your life matters. Support is available.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default NeedSomeoneToTalkToSection;

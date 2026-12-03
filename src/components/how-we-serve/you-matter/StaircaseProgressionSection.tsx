import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'VALUE',
    desc: 'When young people recognize that they are valuable...',
  },
  {
    number: '02',
    title: 'SELF-WORTH',
    desc: 'They begin to value themselves.',
  },
  {
    number: '03',
    title: 'RELATIONSHIPS',
    desc: 'They become more able to value others.',
  },
  {
    number: '04',
    title: 'CONFIDENCE',
    desc: 'Confidence begins to grow.',
  },
  {
    number: '05',
    title: 'PURPOSE',
    desc: 'Purpose begins to grow.',
  },
];

export default function StaircaseProgressionSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const stepCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const taglineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ─── Desktop Scrollytelling (Pinned Section, Scrub Step-by-Step) ───
      mm.add('(min-width: 768px)', () => {
        // Initial resting states
        stepCardRefs.current.forEach((card, idx) => {
          if (!card) return;
          gsap.set(card, { autoAlpha: 0.25, y: 30 });
          if (numberRefs.current[idx]) gsap.set(numberRefs.current[idx], { color: '#A89878' });
          if (titleRefs.current[idx]) gsap.set(titleRefs.current[idx], { color: '#8C7D64' });
          if (descRefs.current[idx]) gsap.set(descRefs.current[idx], { autoAlpha: 0.4 });
          if (lineRefs.current[idx]) gsap.set(lineRefs.current[idx], { width: 0, backgroundColor: '#D4C3A3' });
        });

        if (taglineRef.current) {
          gsap.set(taglineRef.current, { autoAlpha: 0, y: 20 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            pin: stage,
            start: 'top top',
            end: '+=2000',
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Step by step timeline: 01 -> 02 -> 03 -> 04 -> 05 -> Tagline
        const stepDuration = 0.16;
        const stepGap = 0.03;

        steps.forEach((_, idx) => {
          const startTime = 0.04 + idx * (stepDuration + stepGap);
          const card = stepCardRefs.current[idx];
          const num = numberRefs.current[idx];
          const title = titleRefs.current[idx];
          const desc = descRefs.current[idx];
          const line = lineRefs.current[idx];

          if (!card) return;

          // Animate card into full illuminated focus
          tl.to(
            card,
            {
              autoAlpha: 1,
              y: 0,
              duration: stepDuration,
              ease: 'power2.out',
            },
            startTime
          );

          if (num) {
            tl.to(
              num,
              {
                color: '#A009E4',
                duration: stepDuration,
                ease: 'power2.out',
              },
              startTime
            );
          }

          if (title) {
            tl.to(
              title,
              {
                color: '#2C261E',
                duration: stepDuration,
                ease: 'power2.out',
              },
              startTime
            );
          }

          if (desc) {
            tl.to(
              desc,
              {
                autoAlpha: 1,
                color: '#574D3B',
                duration: stepDuration,
                ease: 'power2.out',
              },
              startTime
            );
          }

          if (line) {
            tl.to(
              line,
              {
                width: 36,
                backgroundColor: '#A009E4',
                duration: stepDuration,
                ease: 'power2.out',
              },
              startTime
            );
          }
        });

        // Final conclusion tagline bloom
        if (taglineRef.current) {
          tl.to(
            taglineRef.current,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.14,
              ease: 'power2.out',
            },
            0.88
          );
        }
      });

      // ─── Mobile Scrollytelling (Vertical Natural Scroll Trigger) ───
      mm.add('(max-width: 767px)', () => {
        stepCardRefs.current.forEach((card) => {
          if (!card) return;
          gsap.fromTo(
            card,
            { autoAlpha: 0.2, x: -16 },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.6,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 60%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        if (taglineRef.current) {
          gsap.fromTo(
            taglineRef.current,
            { autoAlpha: 0, y: 15 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: taglineRef.current,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="staircase-progression"
      className="relative w-full bg-[#A009E40D] text-[#2C261E] border-y border-[#A009E4]/15"
    >
      {/* ─── Pinned Stage Viewport ─── */}
      <section
        ref={stageRef}
        className="relative w-full h-screen min-h-[700px] flex flex-col justify-between py-12 sm:py-16 lg:py-20 px-6 sm:px-12 lg:px-16 xl:px-20 select-none overflow-hidden"
      >
        {/* ─── Ambient Glow ─── */}
        <div 
          className="absolute top-1/4 left-10 w-[750px] h-[750px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(160,9,228, 0.1) 0%, transparent 65%)',
            filter: 'blur(100px)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1420px] mx-auto flex-1 flex flex-col justify-between">
          
          {/* ─── Header: Proposition (Figma 1:1 Scale) ─── */}
          <div ref={headerRef} className="max-w-[1281px] space-y-4">
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: '1.22',
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#272624]"
            >
              Our children and young adults are the future of our families, our communities, and our world.
            </h2>

            <p
              style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
              className="text-[15px] sm:text-[18px] leading-[26px] text-[#272624]/80 max-w-[1281px]"
            >
              One of the greatest gifts we can give them is the opportunity to understand their value before the world tries to define it for them. When young people recognize that they are valuable, they begin to value themselves. When they value themselves, they are more likely to value others.
            </p>
          </div>

          {/* ─── 5-Step Descending Diagonal Staircase (Scrollytelling Stepping) ─── */}
          <div className="w-full py-6 sm:py-10 my-auto">
            {/* Desktop/Tablet Diagonal Staircase Grid */}
            <div className="hidden md:grid grid-cols-5 gap-6 lg:gap-8 items-start">
              {steps.map((step, idx) => (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepCardRefs.current[idx] = el;
                  }}
                  style={{ marginTop: `${idx * 52}px` }}
                  className="group relative select-text"
                >
                  {/* Step Number */}
                  <span 
                    ref={(el) => {
                      numberRefs.current[idx] = el;
                    }}
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="block text-[20px] lg:text-[24px] font-bold leading-none text-[#746343]/25 transition-colors"
                  >
                    {step.number}
                  </span>

                  {/* Step Title */}
                  <h3
                    ref={(el) => {
                      titleRefs.current[idx] = el;
                    }}
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="mt-3 text-[20px] lg:text-[24px] font-bold leading-none tracking-normal uppercase text-[#272624] transition-colors"
                  >
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p 
                    ref={(el) => {
                      descRefs.current[idx] = el;
                    }}
                    style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                    className="mt-3 text-[15px] lg:text-[18px] leading-[26px] text-[#272624]/80 transition-colors max-w-[277px]"
                  >
                    {step.desc}
                  </p>

                  {/* Indicator bar that expands as step activates */}
                  <div 
                    ref={(el) => {
                      lineRefs.current[idx] = el;
                    }}
                    className="mt-3.5 h-[2px] rounded-full transition-all duration-300 bg-[#D4C3A3]" 
                  />
                </div>
              ))}
            </div>

            {/* Mobile Vertical Cascade */}
            <div className="md:hidden flex flex-col space-y-6">
              {steps.map((step, idx) => (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepCardRefs.current[idx] = el;
                  }}
                  className="pl-4 border-l-2 border-[#A009E4]/60 space-y-1.5"
                >
                  <span className="text-xs font-serif font-bold text-[#A009E4] tracking-widest">
                    {step.number}
                  </span>
                  <h3
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-lg font-bold text-white uppercase"
                  >
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-300 font-sans leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Bottom Center Conclusion Footnote (Figma 1:1) ─── */}
          <div
            ref={taglineRef}
            className="w-full text-center pb-2"
          >
            <span
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-[#A009E4] text-[20px] sm:text-[24px] font-bold leading-none tracking-normal"
            >
              Strong foundations are built.
            </span>
          </div>

        </div>
      </section>
    </div>
  );
}

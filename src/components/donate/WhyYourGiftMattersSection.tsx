import { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';
import Coin3DCanvas from './Coin3DCanvas';
import story1 from '@/assets/donate/story-1-living-room.png';
import story2 from '@/assets/donate/story-2-woodworking.png';
import story3 from '@/assets/donate/story-3-robotics.png';
import leftLeaf from '@/assets/icons/Frame.png';
import rightLeaf from '@/assets/icons/Frame copy.png';

const stories = [
  {
    id: 1,
    title: 'Creating spaces where people feel welcomed and seen.',
    narrative:
      'Isolation is the quietest crisis of our neighborhoods. Your gifts sustain open, unpoliced living rooms where unhoused neighbors, single parents, and young creatives gather without judgment or prerequisites.',
    image: story1,
    alt: 'Neighbors gathered together in a welcoming community living room',
    side: 'Heads',
  },
  {
    id: 2,
    title: 'Coming alongside people when they need someone to believe in them.',
    narrative:
      'Mentorship isn’t a curriculum; it’s consistency. When someone steps forward to rebuild their life, our mentors walk shoulder-to-shoulder with them through craft, trades, and personal healing.',
    image: story2,
    alt: 'A woodworking mentor and apprentice working together in a workshop',
    side: 'The edge',
  },
  {
    id: 3,
    title: 'Helping make the next chapter possible.',
    narrative:
      'Tools, apprenticeships, studio time, and licensing funds. When a community member determines their pathway forward, your gift ensures that poverty of capital does not extinguish courage.',
    image: story3,
    alt: 'Young people building a robotics project together in STEM laboratory',
    side: 'Tails',
  },
];

export default function WhyYourGiftMattersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const storiesTrackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: storiesTrackRef,
    offset: ['start center', 'end center'],
  });

  // Butter-smooth spring damping for realistic coin rotation
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    restDelta: 0.0001,
  });

  useEffect(() => {
    progressRef.current = smoothed.get();
    return smoothed.on('change', (value) => {
      progressRef.current = Math.max(0, Math.min(1, value));
    });
  }, [smoothed]);

  return (
    <section
      ref={sectionRef}
      id="why-your-gift-matters"
      className="relative w-full bg-[#FAF4E6] text-[#121010] py-16 sm:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 xl:px-20 select-none overflow-hidden"
      aria-label="Why Your Gift Matters Stories"
    >
      {/* Decorative Bottom Leaves */}
      <img
        src={leftLeaf}
        alt=""
        aria-hidden="true"
        className="absolute left-0 bottom-10 w-24 sm:w-32 lg:w-40 opacity-80 pointer-events-none select-none z-0"
      />
      <img
        src={rightLeaf}
        alt=""
        aria-hidden="true"
        className="absolute right-0 bottom-10 w-24 sm:w-32 lg:w-40 opacity-80 pointer-events-none select-none z-0"
      />

      {/* ─── Ambient Purple Atmosphere (Matching Figma Glow) ─── */}
      <div 
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] lg:w-[900px] h-[700px] lg:h-[900px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(160,9,228, 0.14) 0%, transparent 65%)',
            filter: 'blur(90px)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1420px] mx-auto">
        
        {/* ─── Header: Left Title | Right Narrative (Exact Figma) ─── */}
        <header className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-[#272624]/10">
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.15',
            }}
            className="text-[#121010] text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal"
          >
            Why Your Gift<br />Matters
          </h2>
          <p className="text-[#746343] text-[15px] sm:text-[17px] leading-[24px] max-w-md font-sans font-normal md:text-right">
            Your generosity helps create moments of hope, belonging, and new beginnings. We refuse to commodify human struggle into abstract vanity charts. Here is what actually happens.
          </p>
        </header>

        {/* ─── Main Stories Container with Sticky 3D Coin ─── */}
        <div ref={storiesTrackRef} className="relative w-full">
          
          {/* ─── Sticky 3D Floating Coin (Centered between columns) ─── */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-20">
            <div className="sticky top-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none">
              <div className="w-full grid grid-cols-12 items-center pointer-events-none">
                <div className="col-start-6 col-span-2 flex items-center justify-center -ml-3 xl:-ml-5">
                  <div className="relative flex items-center justify-center">
                    {/* Ambient Radial Glow Halo */}
                    <div
                      className="absolute w-[280px] h-[280px] rounded-full pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(160,9,228, 0.35) 0%, transparent 70%)',
                        filter: 'blur(35px)',
                      }}
                      aria-hidden="true"
                    />
                    
                    {/* 3D WebGL Coin Canvas */}
                    <div className="relative w-44 h-44 xl:w-52 xl:h-52 pointer-events-auto">
                      <Coin3DCanvas progressRef={progressRef} className="w-full h-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vertical Stack of 3 Stories */}
          <div className="w-full flex flex-col divide-y divide-[#272624]/10">
            {stories.map((story) => (
              <article
                key={story.id}
                className="w-full py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Title & Subtitle */}
                <div className="lg:col-span-6 space-y-4 max-w-xl pr-0 lg:pr-12">
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      lineHeight: '1.22',
                    }}
                    className="text-[#121010] text-2xl sm:text-3xl lg:text-[38px] font-semibold"
                  >
                    {story.title}
                  </h3>
                  <p className="text-[#272624]/80 text-[15px] sm:text-[17px] leading-[26px] font-sans font-normal max-w-lg">
                    {story.narrative}
                  </p>
                </div>

                {/* Right Column: Photo Card */}
                <div className="lg:col-span-6 flex justify-end pl-0 lg:pl-12">
                  <div className="relative rounded-2xl lg:rounded-[24px] overflow-hidden border border-[#A009E4]/15 shadow-[0_12px_36px_rgba(44,36,29,0.08)] w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[480px] aspect-[16/10]">
                    <img
                      src={story.image}
                      alt={story.alt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

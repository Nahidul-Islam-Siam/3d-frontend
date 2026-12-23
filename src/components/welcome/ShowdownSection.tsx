import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight,
  X,
  Maximize2,
  Mail,
  Phone,
  Globe,
  Info,
  ChevronDown,
  HeartHandshake,
  Calendar
} from 'lucide-react';
import FigmaButton from '@/components/common/FigmaButton';
import PublicUpcomingEventsStrip from '@/components/events/PublicUpcomingEventsStrip';
import auditionBanner from '@/assets/welcome/audition_banner.png';
import showdownPoster from '@/assets/welcome/showdown-poster.png';
import showdownPosterWide from '@/assets/welcome/showdown-poster-wide.jpg';

export interface ShowdownSectionProps {
  id?: string;
  className?: string;
  isStandaloneSection?: boolean;
  asCard?: boolean;
  rounded?: boolean;
  topCreamBand?: boolean;
  bottomCreamBand?: boolean;
  title?: string;
  subtitle?: string;
  hideBadge?: boolean;
  hideEventsStrip?: boolean;
  /** Show the new Figma poster as a plain image: no hover effect, not clickable. */
  staticPoster?: boolean;
}

export default function ShowdownSection({ 
  id = 'chapter-04',
  className = '',
  isStandaloneSection = true,
  asCard = false,
  rounded = true,
  topCreamBand = false,
  bottomCreamBand = false,
  title,
  subtitle,
  hideBadge = false,
  hideEventsStrip = false,
  staticPoster = false,
}: ShowdownSectionProps) {
  const [isFlyerModalOpen, setIsFlyerModalOpen] = useState<boolean>(false);

  // Close flyer modal on Escape, coordinate body overflow and Lenis pause/resume
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFlyerModalOpen(false);
      }
    };

    if (isFlyerModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      // Temporarily pause Lenis smooth scroll while modal is open to ensure native wheel scrolling works
      const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
      lenis?.stop();

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = prevOverflow;
        lenis?.start();
      };
    }
  }, [isFlyerModalOpen]);

  const openModal = () => setIsFlyerModalOpen(true);
  const closeModal = () => setIsFlyerModalOpen(false);

  const content = (
    <div 
      className="w-full space-y-4 sm:space-y-6 px-2 sm:px-4 mx-auto flex flex-col items-center"
      style={{ width: asCard ? '100%' : isStandaloneSection ? 'min(1240px, 94vw)' : 'min(1420px, 94vw, calc((100vh - 165px) * (1978 / 1620)))' }}
    >
      {/* ─── 1. TOP HEADER: SUICIDE AWARENESS SHOWDOWN HIGHLIGHT ─── */}
      <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-4 shrink-0">
        <div className="space-y-2 text-left max-w-[721px]">
          {!hideBadge && (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A009E4]/20 border border-[#A009E4]/40 text-[#D8B4FE] text-[11px] font-semibold uppercase tracking-widest">
              <HeartHandshake className="w-3.5 h-3.5" /> Suicide Awareness Showdown
            </span>
          )}
          <h2 
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#F6F6F6] tracking-normal leading-none"
          >
            {title || "Where Are You Now? Letters to Etcetera"}
          </h2>
          <p className="text-[14px] sm:text-[16px] text-[#F6F6F6] font-sans font-normal leading-[24px] tracking-normal">
            {subtitle || "Sometimes hope begins with one conversation. Through storytelling, theatre, music, and dance, we break the silence and remind every person that tomorrow is worth seeing."}
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#970BCC]/15 border border-[#970BCC]/40 text-[#D8B4FE] text-xs font-sans font-semibold tracking-wide">
              <Calendar className="w-3.5 h-3.5 text-[#970BCC]" />
              Audition Dates: February 19th &amp; 20th
            </span>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
          <Link
            to="/suicide-awareness-showdown"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="inline-flex items-center gap-[10px] px-5 py-3 h-[44px] sm:h-[48px] rounded-[32px] border-[0.5px] border-[#F6F6F6] bg-[#A009E4] hover:bg-[#8A07C5] text-[#F6F6F6] text-[13.5px] sm:text-[15px] font-bold uppercase tracking-wide transition-all shadow-[0_4px_16px_rgba(160,9,228,0.28)] hover:scale-[1.02]"
          >
            <span>TICKETS OPEN NOW</span>
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
              <path d="m9 15 6-6" />
              <circle cx="9.5" cy="9.5" r=".75" fill="currentColor" />
              <circle cx="14.5" cy="14.5" r=".75" fill="currentColor" />
            </svg>
          </Link>
          <FigmaButton
            onClick={openModal}
            variant="outline-white"
            size="sm"
            showArrow={true}
            className="!border-white/50 !text-white !bg-transparent hover:!bg-white/10"
          >
            Audition
          </FigmaButton>
        </div>
      </div>

      {/* ─── 2. POSTER BANNER (Preview Card with Rich Plum Background) ─── */}
      {staticPoster ? (
        <div className="relative w-full rounded-[18px] sm:rounded-[24px] overflow-hidden bg-[#1B0C2A] shrink-0">
          <img
            src={showdownPosterWide}
            alt="Showdown Suicide Awareness Event - Where Are You Now? Letters to Etcetera"
            width={1420}
            height={1161}
            loading="lazy"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </div>
      ) : (
      <div 
        onClick={openModal}
        className="relative w-full rounded-[18px] sm:rounded-[24px] overflow-hidden shadow-[0_25px_60px_rgba(15,4,24,0.85)] border border-purple-500/25 bg-[#1B0C2A] shrink-0 cursor-pointer group"
      >
        <img
          src={auditionBanner}
          alt="Showdown Suicide Awareness Event - Where Are You Now? Letters to Etcetera"
          className="w-full h-auto aspect-[1978/1620] object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
        <div className="absolute inset-0 bg-[#1B0C2A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
          <div className="px-4 py-2 rounded-full bg-[#1A0B2C]/90 backdrop-blur-md border border-purple-400/40 text-white text-xs font-serif tracking-wider uppercase flex items-center gap-2 shadow-2xl scale-95 group-hover:scale-100 transition-transform">
            <Maximize2 className="w-3.5 h-3.5 text-[#970BCC]" />
            <span>Click for Full Details & Auditions</span>
          </div>
        </div>
      </div>
      )}

      {isStandaloneSection && !asCard && !hideEventsStrip && <PublicUpcomingEventsStrip compact className="pt-2" />}
    </div>
  );

  return (
    <>
      {topCreamBand && (
        <div className="w-full h-10 sm:h-14 lg:h-16 bg-[#FAF4E6]" aria-hidden="true" />
      )}

      {asCard ? (
        <div className="w-full py-6 sm:py-10 px-4 sm:px-6">
          <div 
            id={id}
            className={`relative max-w-[1240px] mx-auto rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#251236] via-[#1A0B26] to-[#12071C] border border-purple-500/20 py-8 sm:py-12 px-4 sm:px-8 shadow-2xl overflow-hidden select-none ${className}`}
          >
            {/* Ambient glows inside card */}
            <div className="absolute top-1/2 -left-20 sm:-left-32 -translate-y-1/2 w-[420px] sm:w-[540px] h-[650px] sm:h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(151,11,204,0.42)_0%,_rgba(126,9,171,0.18)_45%,_transparent_75%)] blur-[85px] pointer-events-none" />
            <div className="absolute top-1/2 -right-20 sm:-right-32 -translate-y-1/2 w-[400px] sm:w-[500px] h-[620px] sm:h-[750px] bg-[radial-gradient(ellipse_at_center,_rgba(151,11,204,0.32)_0%,_rgba(126,9,171,0.12)_45%,_transparent_75%)] blur-[85px] pointer-events-none" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none" />

            {content}
          </div>
        </div>
      ) : isStandaloneSection ? (
        <section 
          id={id}
          className={`relative w-full ${rounded ? "bg-[#FAF4E6] pt-4 sm:pt-6 pb-2" : ""} select-none overflow-visible ${className}`}
        >
          <div className={`relative w-full bg-gradient-to-b from-[#251236] via-[#1A0B26] to-[#12071C] ${rounded ? "rounded-[36px] sm:rounded-[52px] lg:rounded-[60px] shadow-2xl" : ""} flex items-center justify-center py-12 sm:py-16 lg:py-20 px-4 sm:px-6 overflow-hidden`}>
            {/* Intense ambient stage lighting glows matching Figma 1:1 */}
            <div className="absolute top-1/2 -left-20 sm:-left-32 -translate-y-1/2 w-[420px] sm:w-[540px] h-[650px] sm:h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(151,11,204,0.42)_0%,_rgba(126,9,171,0.18)_45%,_transparent_75%)] blur-[85px] pointer-events-none" />
            <div className="absolute top-1/2 -right-20 sm:-right-32 -translate-y-1/2 w-[400px] sm:w-[500px] h-[620px] sm:h-[750px] bg-[radial-gradient(ellipse_at_center,_rgba(151,11,204,0.32)_0%,_rgba(126,9,171,0.12)_45%,_transparent_75%)] blur-[85px] pointer-events-none" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none" />
            
            {content}
          </div>
        </section>
      ) : (
        content
      )}

      {bottomCreamBand && (
        <div className="w-full h-10 sm:h-14 lg:h-16 bg-[#FAF4E6]" aria-hidden="true" />
      )}

      {/* ─── AUDITION FLYER MODAL PORTAL (Full Details & Requirements) ─── */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isFlyerModalOpen && (
            <div 
              data-lenis-prevent="true"
              onClick={closeModal}
              className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#10051C]/88 backdrop-blur-md flex justify-center items-start p-3 sm:p-6 md:p-8"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: '#970BCC rgba(255,255,255,0.1)',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {/* Modal Card */}
              <motion.div
                data-lenis-prevent="true"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="relative z-10 w-full max-w-[1080px] my-4 sm:my-8 bg-gradient-to-b from-[#2C1841] via-[#200E32] to-[#160824] border border-purple-500/35 rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 md:p-10 space-y-7 sm:space-y-9 shadow-[0_25px_90px_rgba(10,3,18,0.95)] overflow-hidden"
              >
                {/* Floating Close Button */}
                <button
                  type="button"
                  onClick={closeModal}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer border border-white/20 shadow-xl backdrop-blur-md hover:scale-105"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Ambient background glows inside modal */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#970BCC]/12 rounded-full blur-[130px] pointer-events-none" />
                <div className="absolute top-1/2 right-4 w-96 h-96 bg-[#8b5cf6]/15 rounded-full blur-3xl pointer-events-none" />

                {/* ─── 1. TOP HEADER BAR INSIDE MODAL (Figma Reference) ─── */}
                <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/10 shrink-0">
                  <div className="space-y-1 text-left max-w-xl pr-12 sm:pr-0">
                    <h2 
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-tight leading-tight"
                    >
                      What's Coming Up Next
                    </h2>
                    <p className="text-xs sm:text-[13px] text-stone-300 font-sans leading-normal">
                      Discover our next event—an inspiring experience filled with meaningful stories, connection, and hope.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <a
                      href="https://tickets.liveachievebelieve.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="inline-flex items-center gap-[10px] px-5 py-3 h-[44px] sm:h-[48px] rounded-[32px] border-[0.5px] border-[#F6F6F6] bg-[#A009E4] hover:bg-[#8A07C5] text-[#F6F6F6] text-[13.5px] sm:text-[15px] font-bold uppercase tracking-wide transition-all shadow-[0_4px_16px_rgba(160,9,228,0.28)] hover:scale-[1.02]"
                    >
                      <span>TICKETS OPEN NOW</span>
                      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                        <path d="m9 15 6-6" />
                        <circle cx="9.5" cy="9.5" r=".75" fill="currentColor" />
                        <circle cx="14.5" cy="14.5" r=".75" fill="currentColor" />
                      </svg>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const card = document.getElementById('modal-audition-card');
                        card?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[11px] sm:text-xs font-serif font-medium tracking-wider hover:scale-105 transition-all cursor-pointer"
                    >
                      <span>Audition The Show</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* ─── 2. COMPLETE FLYER POSTER (Full 1978x2560 High-Resolution Data) ─── */}
                <div className="w-full rounded-[18px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-purple-500/25 bg-[#1B0C2A]">
                  <img
                    src={showdownPoster}
                    alt="Showdown Suicide Awareness Event - Where Are You Now? Letters to Etcetera"
                    className="w-full h-auto block select-none"
                  />
                </div>

                {/* ─── 3. IMPORTANT INFORMATION PILL BADGE ─── */}
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const card = document.getElementById('modal-audition-card');
                      card?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3F2D50] hover:bg-[#4E3963] border border-purple-400/30 text-stone-200 text-xs font-sans tracking-wide transition-all shadow-md cursor-pointer hover:scale-105"
                  >
                    <Info className="w-3.5 h-3.5 text-purple-300" />
                    <span>Important Information</span>
                    <ChevronDown className="w-3.5 h-3.5 text-purple-300 animate-bounce" />
                  </button>
                </div>

                {/* ─── 4. COMPLETE AUDITION REQUIREMENTS & CONTACT CARD ─── */}
                <div 
                  id="modal-audition-card"
                  className="w-full rounded-[18px] sm:rounded-[22px] border border-purple-500/35 bg-gradient-to-br from-[#230C38]/95 via-[#1A082B]/95 to-[#130520]/98 p-5 sm:p-7 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-md"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    
                    {/* Left Column: Requirements */}
                    <div className="lg:col-span-7 space-y-3.5 text-left">
                      <h3 
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        className="text-lg sm:text-xl font-bold text-white tracking-wide uppercase leading-snug"
                      >
                        WE WOULD STILL LOVE TO SEE YOUR TALENT.
                      </h3>

                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#970BCC]/20 border border-[#970BCC]/40 text-[#D8B4FE] text-xs font-sans font-semibold tracking-wide">
                        <Calendar className="w-3.5 h-3.5 text-[#970BCC]" />
                        <span>Audition Dates: February 19th &amp; 20th</span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs sm:text-sm font-semibold text-stone-200 font-sans">
                          Please include:
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-[13px] text-stone-300 font-sans leading-relaxed list-disc list-inside">
                          <li><strong className="text-white font-medium">All performers:</strong> A current headshot and a video of yourself performing a monologue.</li>
                          <li><strong className="text-white font-medium">Singers:</strong> An additional, separate video singing a portion of a song that showcases your voice.</li>
                          <li><strong className="text-white font-medium">Dancers:</strong> An additional, separate video demonstrating your dance ability.</li>
                          <li><strong className="text-white font-medium">Singers and dancers:</strong> You may submit both additional videos.</li>
                          <li>Include your name and contact information with your submission.</li>
                        </ul>
                      </div>

                      <p className="pt-2.5 border-t border-white/10 text-[11px] text-stone-400 font-sans italic leading-relaxed">
                        This production explores sensitive themes involving mental health and suicide awareness. Performers are not expected to share personal experiences.
                      </p>
                    </div>

                    {/* Right Column: Contact Details */}
                    <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-6 space-y-3.5 text-left">
                      <div>
                        <h4 
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          className="text-base sm:text-lg font-bold text-white tracking-wide"
                        >
                          Live Achieve Believe, Inc.
                        </h4>
                        <p className="text-xs text-stone-400 font-sans mt-0.5">
                          People Matter. Every Story Matters.
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-1">
                        {/* Audition Email */}
                        <a 
                          href="mailto:auditions@thelab-inc.org"
                          className="group flex items-center gap-2.5 p-1.5 -mx-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-purple-300 group-hover:text-[#970BCC] group-hover:border-purple-500/30 transition-colors shrink-0">
                            <Mail className="w-3 h-3" />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-sans">Audition Inquiries</span>
                            <span className="block text-xs text-stone-200 group-hover:text-white transition-colors truncate">auditions@thelab-inc.org</span>
                          </div>
                        </a>

                        {/* Phone */}
                        <a 
                          href="tel:8132553592"
                          className="group flex items-center gap-2.5 p-1.5 -mx-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-purple-300 group-hover:text-[#970BCC] group-hover:border-purple-500/30 transition-colors shrink-0">
                            <Phone className="w-3 h-3" />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-sans">Phone</span>
                            <span className="block text-xs text-stone-200 group-hover:text-white transition-colors truncate">813-255-3592</span>
                          </div>
                        </a>

                        {/* Website */}
                        <a 
                          href="https://thelab-inc.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2.5 p-1.5 -mx-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-purple-300 group-hover:text-[#970BCC] group-hover:border-purple-500/30 transition-colors shrink-0">
                            <Globe className="w-3 h-3" />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-sans">Website</span>
                            <span className="block text-xs text-stone-200 group-hover:text-white transition-colors truncate">thelab-inc.org</span>
                          </div>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

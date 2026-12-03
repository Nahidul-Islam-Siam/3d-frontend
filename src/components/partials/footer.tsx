import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import logoWithText from '@/assets/logo/logo-with-text.png';

interface FooterProps {
  isHidden?: boolean;
  className?: string;
  isHome?: boolean;
}

export default function Footer({ isHidden = false, className = '' }: FooterProps) {
  if (isHidden) return null;

  return (
    <footer 
      className={`w-full mt-12 sm:mt-16 lg:mt-24 bg-[#FAF4E6] text-stone-800 border-t border-[#A009E4] rounded-t-[32px] sm:rounded-t-[40px] pt-14 sm:pt-16 pb-10 sm:pb-12 font-sans select-none ${className}`}
    >
      <div className="w-full max-w-[1420px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 xl:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img 
                src={logoWithText} 
                alt="Live Achieve Believe" 
                className="h-[46px] sm:h-[56px] w-auto object-contain"
              />
            </Link>

            <p className="text-[14px] sm:text-[15px] text-[#56423C] leading-[24px] max-w-[457px] font-sans font-normal">
              Dedicated to elevating resilience, nurturing collective human potential, and bringing hope through documentary storytelling and compassionate direct action.
            </p>
          </div>

          {/* Col 2: Pathways */}
          <div className="lg:col-span-2 xl:col-span-2 space-y-4">
            <h4 className="text-[16px] leading-none font-bold tracking-normal text-[#A009E4] uppercase font-sans">
              PATHWAYS
            </h4>
            <ul className="space-y-3 text-[16px] leading-none text-[#56423C] font-sans font-normal">
              <li>
                <Link to="/" className="hover:text-[#A009E4] transition-colors">
                  Welcome
                </Link>
              </li>
              <li>
                <Link to="/experience-the-story" className="hover:text-[#A009E4] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/how-we-serve" className="hover:text-[#A009E4] transition-colors">
                  How We Serve
                </Link>
              </li>
              <li>
                <Link to="/meet-us" className="hover:text-[#A009E4] transition-colors">
                  Stewards &amp; Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Engagement */}
          <div className="lg:col-span-2 xl:col-span-2 space-y-4">
            <h4 className="text-[16px] leading-none font-bold tracking-normal text-[#A009E4] uppercase font-sans">
              ENGAGEMENT
            </h4>
            <ul className="space-y-3 text-[16px] leading-none text-[#56423C] font-sans font-normal">
              <li>
                <Link to="/movement" className="hover:text-[#A009E4] transition-colors">
                  The Show Broadcast
                </Link>
              </li>
              <li>
                <Link to="/#visitor-interest-form" className="hover:text-[#A009E4] transition-colors">
                  Volunteer &amp; Partner
                </Link>
              </li>
              <li>
                <Link to="/donate" className="hover:text-[#A009E4] transition-colors">
                  Give Hope
                </Link>
              </li>
              <li>
                <Link to="/who-we-are" className="hover:text-[#A009E4] transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Next Event Broadcast Box */}
          <div className="lg:col-span-4 xl:col-span-4">
            <div className="rounded-[16px] border border-[#A009E4] bg-[#A009E40D] p-6 space-y-4">
              <span className="block text-[14px] leading-[16px] font-bold tracking-normal text-[#A009E4] uppercase font-sans">
                NEXT EVENT BROADCAST
              </span>
              
              <h5 
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-[20px] sm:text-[22px] leading-[30px] font-medium text-[#1B1B1E]"
              >
                Voices of Conviction: Annual Showcase
              </h5>

              <p className="text-[14px] leading-[20px] text-[#56423C] font-sans font-normal">
                Join our global community for an evening of live retrospective stories, unscripted dialogues, and musical reflections.
              </p>

              <div className="flex items-center gap-2 text-[14px] leading-[20px] font-normal text-[#1B1B1E] font-sans">
                <Calendar className="w-4 h-4 text-[#A009E4] shrink-0" />
                <span>November 14, 2026 • 7:00 PM EST</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-Bar with thin divider */}
        <div className="w-full mt-12 sm:mt-14 pt-6 border-t border-[#A009E4]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] leading-[14px] text-[#0B0B0A] font-sans">
          <p>
            © 2026 Live Achieve Believe (LAB) Foundation. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-[#0B0B0A] font-sans">
            <Link to="/privacy" className="hover:text-[#A009E4] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#A009E4] transition-colors">
              Terms and Condition
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

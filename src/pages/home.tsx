import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from '../components/Seo';
import WelcomeExperience from '@/components/welcome/WelcomeExperience';
import StepInsideWelcomeSection from '@/components/welcome/StepInsideWelcomeSection';
import ShowdownSection from '@/components/welcome/ShowdownSection';
import VisitorInterestFormSection from '@/components/welcome/VisitorInterestFormSection';
import TakingTheStageSection from '@/components/welcome/TakingTheStageSection';
import FourDoorsSection from '@/components/welcome/FourDoorsSection';
import { TakeAMomentSection } from '@/components/welcome/TakeAMomentSection';
import NeedSomeoneToTalkToSection from '@/components/welcome/NeedSomeoneToTalkToSection';
import OneMissionManyExpressionsSection from '@/components/welcome/OneMissionManyExpressionsSection';
import RoomForYourStorySection from '@/components/welcome/RoomForYourStorySection';

export default function Home() {
  const location = useLocation();
  // Countdown → intro video → page starts at "Step Inside". Skip the video for deep links
  // and for visitors who already watched it this session.
  const [videoDone, setVideoDone] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.hash) return true;
    try {
      return sessionStorage.getItem('lab_welcome_video_seen') === 'true';
    } catch {
      return false;
    }
  });

  const handleVideoFinished = () => {
    try {
      sessionStorage.setItem('lab_welcome_video_seen', 'true');
    } catch {}
    setVideoDone(true);
  };

  useEffect(() => {
    // Handle hash deep link (e.g. #your-story or #visitor-interest-form)
    if (location.hash) {
      window.dispatchEvent(new CustomEvent('reveal-navbar'));
      const hashId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const target = document.getElementById(hashId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <>
      <Seo 
        title="Live Achieve Believe — Welcome" 
        description="An invitation to experience a place where compassion becomes action, hope becomes visible, and every story matters." 
      />

      {/* ─── 0. Welcome Video Hero (Cinematic Entrance) ─── */}
      {!videoDone && <WelcomeExperience onFinished={handleVideoFinished} />}

      {/* ─── Root Page Canvas (#FAF4E6) — shown after the intro video ─── */}
      {videoDone && (
      <div className="w-full bg-[#FAF4E6] pt-[84px]">
        {/* ─── 1. Step Inside. You Matter Here. ─── */}
        <StepInsideWelcomeSection />

        {/* ─── 2. What's Coming Up Next — Suicide Awareness Showdown promo ─── */}
        <ShowdownSection
          id="what-coming-up-next"
          title="What's Coming Up Next"
          subtitle="Discover our next event—an inspiring experience filled with meaningful stories, connection, and hope."
          hideBadge
          hideEventsStrip
        />

        {/* ─── 3. Something Extraordinary Is Taking the Stage ─── */}
        <TakingTheStageSection id="taking-the-stage" />

        {/* ─── 4. Where would you like to go? (Four Doors) ─── */}
        <FourDoorsSection id="four-doors" />

        {/* ─── 5. Take a Moment. This One Is for You. ─── */}
        <TakeAMomentSection id="take-a-moment" />

        {/* ─── 6. Need Someone to Talk To? ─── */}
        <NeedSomeoneToTalkToSection id="need-someone-to-talk-to" />

        {/* ─── 7. One Mission. Many Expressions. ─── */}
        <OneMissionManyExpressionsSection id="one-mission-many-expressions" />

        {/* ─── 8. Now There's Room for Your Story ─── */}
        <RoomForYourStorySection id="room-for-your-story" />

        {/* ─── 9. Get Involved with LAB — visitor interest form ─── */}
        <span id="your-story" className="block -mt-24 pt-24 pointer-events-none" />
        <VisitorInterestFormSection id="visitor-interest-form" />
      </div>
      )}
    </>
  );
}

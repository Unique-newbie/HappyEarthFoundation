import HeroCarousel from '@/components/home/HeroCarousel';
import AboutSection from '@/components/home/AboutSection';
import PeopleSection from '@/components/home/PeopleSection';
import RecentCampaigns from '@/components/home/RecentCampaigns';
import ImpactStats from '@/components/home/ImpactStats';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <PeopleSection />
      <RecentCampaigns />
      <ImpactStats />
      <TestimonialsSection />
      <CTASection />
      <NewsletterSection />
    </>
  );
}

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import StatsSection from '@/components/home/StatsSection';
import ServicesSection from '@/components/home/ServicesSection';
import WhyChooseSection from '@/components/home/WhyChooseSection';
import ClientsSection from '@/components/home/ClientsSection';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import MissionSection from '@/components/home/MissionSection';
import PricingSection from '@/components/home/PricingSection';
import FaqSection from '@/components/home/FaqSection';
import BlogSection from '@/components/home/BlogSection';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <StatsSection />
      <ServicesSection />
      <WhyChooseSection />
      <ClientsSection />
      <HowItWorksSection />
      <FeaturesSection />
      <MissionSection />
      <PricingSection />
      <FaqSection />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default Home;

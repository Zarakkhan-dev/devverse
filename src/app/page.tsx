import SiteHeader from '@/components/home/SiteHeader';
import Hero from '@/components/home/Hero';
import ProductFamily from '@/components/home/ProductFamily';
import ParentGroup from '@/components/home/ParentGroup';
import ServicesSection from '@/components/home/ServicesSection';
import WorkCarousel from '@/components/home/WorkCarousel';
import VisionTestimonials from '@/components/home/VisionTestimonials';
import CtaBanner from '@/components/home/CtaBanner';
import SiteFooter from '@/components/home/SiteFooter';
import ScrollFX from '@/components/home/ScrollFX';

export default function HomePage() {
  return (
    <div className="dvx">
      <noscript>
        <style>{`[data-dvx-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <ScrollFX />
      <SiteHeader />
      <main>
        <Hero />
        <ProductFamily />
        <ParentGroup />
        <ServicesSection />
        <WorkCarousel />
        <VisionTestimonials />
        <CtaBanner />
      </main>
      <SiteFooter />
    </div>
  );
}

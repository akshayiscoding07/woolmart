import Hero from '../components/Hero';
import CategoryShowcase from '../components/CategoryShowcase';
import BestSellers from '../components/BestSellers';
import WhyWoolmart from '../components/WhyWoolmart';
import LifestyleGallery from '../components/LifestyleGallery';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoryShowcase />
      <BestSellers />
      <WhyWoolmart />
      <LifestyleGallery />
      <Testimonials />
    </main>
  );
}

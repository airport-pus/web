import { LandingMain } from '../src/styles/landing-ending';
import ProductStorySection from './ProductStorySection';
import SkyHero from './SkyHero';

export default function AppLanding() {
  return (
    <LandingMain>
      <SkyHero />
      <ProductStorySection />
    </LandingMain>
  );
}

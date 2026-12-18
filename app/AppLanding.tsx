import { LandingMain } from '../src/styles/landing-ending';
import ProductStorySection from './ProductStorySection';
import FlapHero from './FlapHero';

export default function AppLanding() {
  return (
    <LandingMain>
      <FlapHero />
      <ProductStorySection />
    </LandingMain>
  );
}

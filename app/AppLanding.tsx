import JourneyHero from './JourneyHero';
import PhoneStory from './PhoneStory';

export default function AppLanding() {
  return (
    <main>
      <JourneyHero />
      <div id="product-story"><PhoneStory /></div>
    </main>
  );
}

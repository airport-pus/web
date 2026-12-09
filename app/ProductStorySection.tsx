import PhoneStory from './PhoneStory';
import TravelShowcase from '../src/features/travel-showcase/TravelShowcase';
import { ProductStory } from '../src/styles/product-story';
export default function ProductStorySection() {
 return <ProductStory id="product-story">
    <PhoneStory />
    <TravelShowcase />
 </ProductStory>;
}

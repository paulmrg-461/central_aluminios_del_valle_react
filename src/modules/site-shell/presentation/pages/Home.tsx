import Hero from '../sections/Hero';
import FeaturedProducts from '../sections/FeaturedProducts';
import WhyChooseUs from '../sections/WhyChooseUs';
import Testimonials from '../sections/Testimonials';
import CallToAction from '../sections/CallToAction';
import { Reveal } from '../../../../design-system';

const Home = () => {
  return (
    <div>
      <Hero />
      <Reveal>
        <FeaturedProducts />
      </Reveal>
      <Reveal>
        <WhyChooseUs />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <CallToAction />
      </Reveal>
    </div>
  );
};

export default Home;

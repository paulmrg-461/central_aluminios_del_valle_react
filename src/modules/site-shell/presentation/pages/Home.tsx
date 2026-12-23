import Hero from '../sections/Hero';
import FeaturedProducts from '../sections/FeaturedProducts';
import WhyChooseUs from '../sections/WhyChooseUs';
import Sectors from '../sections/Sectors';
import Faq from '../sections/Faq';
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
        <Sectors />
      </Reveal>
      <Reveal>
        <Faq />
      </Reveal>
      <Reveal>
        <CallToAction />
      </Reveal>
    </div>
  );
};

export default Home;

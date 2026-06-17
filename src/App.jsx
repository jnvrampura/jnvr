import Gallery from "./components/Gallery";
import CampusTour from "./sections/CampusTour";
import CampusLife from "./sections/CampusLife";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import Footer from "./components/Footer";
import About from "./sections/About";
import Academics from "./sections/Academics";
import Celebrations from "./sections/Celebrations";
import Farewell from "./sections/Farewell";
import Batch2025 from "./sections/Batch2025";
import Feedback from "./sections/Feedback";
import Community from "./sections/Community";
import Quote from "./sections/Quote";
import PageLoader from "./components/PageLoader";
import Achievements from "./sections/Achievements";
import Memories from "./sections/Memories";
import Stats from "./sections/Stats";
import Motto from "./sections/Motto"
import ScrollTop from "./components/ScrollTop";
import Legacy from "./sections/Legacy";
import WhyNavodaya from "./sections/WhyNavodaya";
import ThemeToggle from "./components/ThemeToggle";
import Welcome from "./sections/Welcome";
import EndBanner from "./sections/EndBanner";
import NavodayaJourney from "./sections/NavodayaJourney";
import Message from "./sections/Message";
import CampusShowcase from "./sections/CampusShowcase";
import ParallaxSection from "./sections/ParallaxSection";
import SupportCommunity from "./sections/SupportCommunity";
import FunFacts from "./sections/FunFacts";
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <PageLoader>

      <Navbar />

      <HeroSlider />

      <Welcome />

      <Stats />

      <Motto />

      <WhyNavodaya />

      <About />

      <CampusShowcase />

      <CampusLife />

      <Academics />

      <CampusTour />

      <Celebrations />

      <Farewell />

      <Batch2025 />

      <Legacy />

      <FunFacts />

      <Gallery />

      <ParallaxSection />

      <Achievements />

      <Memories />

      <NavodayaJourney />

      <Community />

      <Feedback />

      <Quote />

      <Message />

      <EndBanner />

      <SupportCommunity />

      <ScrollTop />

      <ThemeToggle />

      <Footer />

      <SpeedInsights />

    </PageLoader>
  );
}

export default App;

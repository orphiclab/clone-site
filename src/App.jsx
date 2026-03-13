import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Platform from './components/Platform';
import MeetYuna from './components/MeetYuna';
import Customers from './components/Customers';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#05080A] text-white/70 min-h-screen selection:bg-neon selection:text-black font-inter">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Platform />
        <MeetYuna />
        <Customers />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
// import { Pricing } from './components/Pricing';
import { HowItWorks } from './components/HowItWorks';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        {/* <Pricing /> */}
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}

export default App;
